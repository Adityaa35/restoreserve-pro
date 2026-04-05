const { randomUUID } = require('crypto');
const { TimeSlot, Table, Restaurant } = require('../models/mysql');
const Booking = require('../models/mongo/Booking');
const { sequelize } = require('../config/mysql');
const ApiError = require('../utils/ApiError');
const { BOOKING_STATUS, TABLE_STATUS } = require('../config/constants');
const { Op } = require('sequelize');

class BookingService {
  async createBooking(customerId, data) {
    const { restaurantId, tableId, slotId, date, guestCount, guestInfo, specialRequests } = data;

    const t = await sequelize.transaction();
    try {
      const [updatedCount] = await TimeSlot.update(
        { isBooked: true },
        {
          where: { id: slotId, tableId, restaurantId, date, isBooked: false, isBlocked: false },
          transaction: t,
        }
      );

      if (updatedCount === 0) throw ApiError.conflict('This time slot is no longer available');

      const slot = await TimeSlot.findOne({ where: { id: slotId }, transaction: t });

      const table = await Table.findOne({
        where: { id: tableId, restaurantId, isActive: true },
        transaction: t,
      });

      if (!table) throw ApiError.notFound('Table not found');
      if (table.status === TABLE_STATUS.MAINTENANCE) throw ApiError.conflict('Table is under maintenance');
      if (guestCount > table.capacity) throw ApiError.badRequest(`Table capacity is ${table.capacity}. Requested: ${guestCount}`);
      if (guestCount < table.minCapacity) throw ApiError.badRequest(`Minimum capacity for this table is ${table.minCapacity}`);

      const existingBooking = await Booking.findOne({
        customerId,
        date,
        status: { $in: [BOOKING_STATUS.PENDING, BOOKING_STATUS.CONFIRMED] },
        startTime: slot.startTime,
      });
      if (existingBooking) throw ApiError.conflict('You already have a booking at this time');

      const booking = await Booking.create({
        bookingReference: this._generateBookingRef(),
        customerId,
        restaurantId,
        tableId,
        slotId,
        date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        guestCount,
        guestInfo,
        specialRequests: specialRequests || null,
        status: BOOKING_STATUS.CONFIRMED,
        confirmedAt: new Date(),
      });

      await TimeSlot.update(
        { bookingId: booking._id.toString() },
        { where: { id: slotId }, transaction: t }
      );

      await t.commit();
      return booking;
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async cancelBooking(bookingId, userId, reason = null, isAdmin = false) {
    const booking = await Booking.findById(bookingId);
    if (!booking) throw ApiError.notFound('Booking not found');

    if (!isAdmin && booking.customerId.toString() !== userId.toString()) {
      throw ApiError.forbidden('You can only cancel your own bookings');
    }

    if ([BOOKING_STATUS.CANCELLED, BOOKING_STATUS.COMPLETED].includes(booking.status)) {
      throw ApiError.badRequest(`Booking is already ${booking.status}`);
    }

    const restaurant = await Restaurant.findByPk(booking.restaurantId);
    if (restaurant && !isAdmin) {
      const bookingDateTime = new Date(`${booking.date}T${booking.startTime}`);
      const hoursUntilBooking = (bookingDateTime - new Date()) / (1000 * 60 * 60);
      if (hoursUntilBooking < restaurant.cancellationPolicy) {
        throw ApiError.badRequest(
          `Cancellation must be made at least ${restaurant.cancellationPolicy} hours in advance`
        );
      }
    }

    const t = await sequelize.transaction();
    try {
      await booking.updateOne({
        status: BOOKING_STATUS.CANCELLED,
        cancellationReason: reason,
        cancelledAt: new Date(),
        cancelledBy: userId,
      });

      await TimeSlot.update(
        { isBooked: false, bookingId: null },
        { where: { id: booking.slotId }, transaction: t }
      );

      await t.commit();
      return booking;
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async getCustomerBookings(customerId, { page = 1, limit = 10, status }) {
    const query = { customerId };
    if (status) query.status = status;

    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit)),
      Booking.countDocuments(query),
    ]);

    return { bookings, total };
  }

  async getRestaurantBookings(restaurantId, { page = 1, limit = 10, date, status }) {
    const query = { restaurantId };
    if (date) query.date = date;
    if (status) query.status = status;

    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .populate('customerId', 'firstName lastName email phone')
        .sort({ date: 1, startTime: 1 })
        .skip((page - 1) * limit)
        .limit(Number(limit)),
      Booking.countDocuments(query),
    ]);

    return { bookings, total };
  }

  async getAvailableSlots(restaurantId, tableId, date) {
    const slots = await TimeSlot.findAll({
      where: {
        restaurantId,
        tableId,
        date,
        isBooked: false,
        isBlocked: false,
        startTime: { [Op.gt]: sequelize.fn('NOW') },
      },
      order: [['start_time', 'ASC']],
      attributes: ['id', 'startTime', 'endTime', 'date'],
    });

    return slots;
  }

  async getBookingById(bookingId, userId, isAdmin = false) {
    const booking = await Booking.findById(bookingId).populate(
      'customerId',
      'firstName lastName email phone'
    );
    if (!booking) throw ApiError.notFound('Booking not found');

    if (!isAdmin && booking.customerId._id.toString() !== userId.toString()) {
      throw ApiError.forbidden('Access denied');
    }

    return booking;
  }

  async updateBookingStatus(bookingId, status, updatedBy) {
    const booking = await Booking.findById(bookingId);
    if (!booking) throw ApiError.notFound('Booking not found');

    const update = { status };
    if (status === BOOKING_STATUS.COMPLETED) update.completedAt = new Date();

    await booking.updateOne(update);
    return booking;
  }

  _generateBookingRef() {
    const prefix = 'RRP';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  }
}

module.exports = new BookingService();