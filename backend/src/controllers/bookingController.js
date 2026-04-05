const bookingService = require('../services/bookingService');
const ApiResponse = require('../utils/ApiResponse');
const { ROLES } = require('../config/constants');

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const createBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.createBooking(req.user._id, req.body);
  return ApiResponse.created(res, { booking }, 'Booking confirmed successfully');
});

const cancelBooking = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === ROLES.ADMIN;
  const booking = await bookingService.cancelBooking(
    req.params.id,
    req.user._id,
    req.body.reason,
    isAdmin
  );
  return ApiResponse.success(res, { booking }, 'Booking cancelled');
});

const getMyBookings = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const { bookings, total } = await bookingService.getCustomerBookings(req.user._id, {
    page, limit, status,
  });
  return ApiResponse.paginated(res, bookings, total, page, limit, 'My bookings');
});

const getBookingById = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === ROLES.ADMIN;
  const booking = await bookingService.getBookingById(req.params.id, req.user._id, isAdmin);
  return ApiResponse.success(res, { booking });
});

const getRestaurantBookings = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, date, status } = req.query;
  const { bookings, total } = await bookingService.getRestaurantBookings(
    req.params.restaurantId,
    { page, limit, date, status }
  );
  return ApiResponse.paginated(res, bookings, total, page, limit);
});

const getAvailableSlots = asyncHandler(async (req, res) => {
  const { restaurantId, tableId, date } = req.query;
  const slots = await bookingService.getAvailableSlots(restaurantId, tableId, date);
  return ApiResponse.success(res, { slots });
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await bookingService.updateBookingStatus(
    req.params.id,
    req.body.status,
    req.user._id
  );
  return ApiResponse.success(res, { booking }, 'Booking status updated');
});

module.exports = {
  createBooking,
  cancelBooking,
  getMyBookings,
  getBookingById,
  getRestaurantBookings,
  getAvailableSlots,
  updateBookingStatus,
};