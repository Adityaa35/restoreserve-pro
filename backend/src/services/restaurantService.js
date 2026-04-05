const { randomUUID } = require('crypto');
const { Restaurant, Table, TimeSlot } = require('../models/mysql');
const { sequelize } = require('../config/mysql');
const ApiError = require('../utils/ApiError');
const { RESTAURANT_STATUS, SLOT_DURATION_MINUTES } = require('../config/constants');
const { Op } = require('sequelize');

class RestaurantService {
  async create(ownerId, data) {
    const slug = await this._generateUniqueSlug(data.name);
    const restaurant = await Restaurant.create({ ...data, ownerId, slug, id: randomUUID() });
    return restaurant;
  }

  async findAll({ page = 1, limit = 10, city, cuisine, priceRange, search, status }) {
    const offset = (page - 1) * limit;
    const where = { status: status || RESTAURANT_STATUS.ACTIVE };

    if (city) where['address'] = sequelize.where(sequelize.fn('JSON_EXTRACT', sequelize.col('address'), '$.city'), { [Op.like]: `%${city}%` });
    if (priceRange) where.priceRange = priceRange;
    if (search) where.name = { [Op.like]: `%${search}%` };

    const { count, rows } = await Restaurant.findAndCountAll({
      where,
      limit: Number(limit),
      offset,
      order: [['averageRating', 'DESC'], ['createdAt', 'DESC']],
      attributes: { exclude: ['deletedAt'] },
    });

    return { restaurants: rows, total: count };
  }

  async findById(id) {
    const restaurant = await Restaurant.findByPk(id, {
      include: [{ model: Table, as: 'tables', where: { isActive: true }, required: false }],
    });
    if (!restaurant) throw ApiError.notFound('Restaurant not found');
    return restaurant;
  }

  async findByOwner(ownerId, { page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;
    const { count, rows } = await Restaurant.findAndCountAll({
      where: { ownerId },
      limit: Number(limit),
      offset,
      order: [['createdAt', 'DESC']],
    });
    return { restaurants: rows, total: count };
  }

  async update(id, ownerId, data, isAdmin = false) {
    const restaurant = await Restaurant.findByPk(id);
    if (!restaurant) throw ApiError.notFound('Restaurant not found');
    if (!isAdmin && restaurant.ownerId !== ownerId) throw ApiError.forbidden('Not your restaurant');

    if (data.name && data.name !== restaurant.name) {
      data.slug = await this._generateUniqueSlug(data.name, id);
    }

    await restaurant.update(data);
    return restaurant.reload();
  }

  async delete(id, ownerId, isAdmin = false) {
    const restaurant = await Restaurant.findByPk(id);
    if (!restaurant) throw ApiError.notFound('Restaurant not found');
    if (!isAdmin && restaurant.ownerId !== ownerId) throw ApiError.forbidden('Not your restaurant');
    await restaurant.destroy();
    return true;
  }

  async generateDailySlots(restaurantId, tableId, date) {
    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) throw ApiError.notFound('Restaurant not found');

    const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const hours = restaurant.openingHours[dayName];
    if (!hours || hours.isClosed) throw ApiError.badRequest('Restaurant is closed on this day');

    const existing = await TimeSlot.count({ where: { tableId, date } });
    if (existing > 0) throw ApiError.conflict('Slots already generated for this date');

    const slots = this._buildSlots(restaurantId, tableId, date, hours.open, hours.close);
    await TimeSlot.bulkCreate(slots);
    return slots.length;
  }

  _buildSlots(restaurantId, tableId, date, openTime, closeTime) {
    const slots = [];
    const [openH, openM] = openTime.split(':').map(Number);
    const [closeH, closeM] = closeTime.split(':').map(Number);
    let current = openH * 60 + openM;
    const end = closeH * 60 + closeM;

    while (current + SLOT_DURATION_MINUTES <= end) {
      const startH = String(Math.floor(current / 60)).padStart(2, '0');
      const startM = String(current % 60).padStart(2, '0');
      const endMin = current + SLOT_DURATION_MINUTES;
      const endH = String(Math.floor(endMin / 60)).padStart(2, '0');
      const endMStr = String(endMin % 60).padStart(2, '0');

      slots.push({
        id: randomUUID(),
        restaurantId,
        tableId,
        date,
        startTime: `${startH}:${startM}:00`,
        endTime: `${endH}:${endMStr}:00`,
        isBooked: false,
        isBlocked: false,
      });
      current += SLOT_DURATION_MINUTES;
    }
    return slots;
  }

  async _generateUniqueSlug(name, excludeId = null) {
    let slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    let count = 0;
    while (true) {
      const candidate = count === 0 ? slug : `${slug}-${count}`;
      const where = { slug: candidate };
      if (excludeId) where.id = { [Op.ne]: excludeId };
      const exists = await Restaurant.findOne({ where });
      if (!exists) return candidate;
      count++;
    }
  }
}

module.exports = new RestaurantService();