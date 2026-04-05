const User = require('../models/mongo/User');
const Booking = require('../models/mongo/Booking');
const { Restaurant, Table } = require('../models/mysql');
const { sequelize } = require('../config/mysql');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const { BOOKING_STATUS, RESTAURANT_STATUS } = require('../config/constants');

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalRestaurants, totalBookings, bookingsByStatus] = await Promise.all([
    User.countDocuments({ isActive: true }),
    Restaurant.count({ where: { status: RESTAURANT_STATUS.ACTIVE } }),
    Booking.countDocuments(),
    Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
  ]);

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const recentBookings = await Booking.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });
  const newUsers = await User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });

  return ApiResponse.success(res, {
    stats: {
      totalUsers,
      totalRestaurants,
      totalBookings,
      recentBookings,
      newUsers,
      bookingsByStatus: bookingsByStatus.reduce((acc, b) => {
        acc[b._id] = b.count;
        return acc;
      }, {}),
    },
  });
});

const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, role, search } = req.query;
  const query = {};
  if (role) query.role = role;
  if (search) query.$or = [
    { email: { $regex: search, $options: 'i' } },
    { firstName: { $regex: search, $options: 'i' } },
    { lastName: { $regex: search, $options: 'i' } },
  ];

  const [users, total] = await Promise.all([
    User.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit)),
    User.countDocuments(query),
  ]);

  return ApiResponse.paginated(res, users, total, page, limit);
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive },
    { new: true }
  );
  if (!user) throw ApiError.notFound('User not found');
  return ApiResponse.success(res, { user }, `User ${isActive ? 'activated' : 'deactivated'}`);
});

const updateRestaurantStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!Object.values(RESTAURANT_STATUS).includes(status)) {
    throw ApiError.badRequest('Invalid status');
  }

  const restaurant = await Restaurant.findByPk(req.params.id);
  if (!restaurant) throw ApiError.notFound('Restaurant not found');

  await restaurant.update({ status });
  return ApiResponse.success(res, { restaurant }, 'Restaurant status updated');
});

const getAllBookings = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, restaurantId, date } = req.query;
  const query = {};
  if (status) query.status = status;
  if (restaurantId) query.restaurantId = restaurantId;
  if (date) query.date = date;

  const [bookings, total] = await Promise.all([
    Booking.find(query)
      .populate('customerId', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit)),
    Booking.countDocuments(query),
  ]);

  return ApiResponse.paginated(res, bookings, total, page, limit);
});

module.exports = {
  getDashboardStats,
  getAllUsers,
  updateUserStatus,
  updateRestaurantStatus,
  getAllBookings,
};