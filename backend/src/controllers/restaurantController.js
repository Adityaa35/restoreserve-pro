const restaurantService = require('../services/restaurantService');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../config/constants');

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const createRestaurant = asyncHandler(async (req, res) => {
  const restaurant = await restaurantService.create(req.user._id.toString(), req.body);
  return ApiResponse.created(res, { restaurant }, 'Restaurant created successfully');
});

const getAllRestaurants = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, city, cuisine, priceRange, search } = req.query;
  const { restaurants, total } = await restaurantService.findAll({
    page, limit, city, cuisine, priceRange, search,
  });
  return ApiResponse.paginated(res, restaurants, total, page, limit);
});

const getRestaurantById = asyncHandler(async (req, res) => {
  const restaurant = await restaurantService.findById(req.params.id);
  return ApiResponse.success(res, { restaurant });
});

const getMyRestaurants = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const { restaurants, total } = await restaurantService.findByOwner(
    req.user._id.toString(),
    { page, limit }
  );
  return ApiResponse.paginated(res, restaurants, total, page, limit, 'My restaurants');
});

const updateRestaurant = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === ROLES.ADMIN;
  const restaurant = await restaurantService.update(
    req.params.id,
    req.user._id.toString(),
    req.body,
    isAdmin
  );
  return ApiResponse.success(res, { restaurant }, 'Restaurant updated');
});

const deleteRestaurant = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === ROLES.ADMIN;
  await restaurantService.delete(req.params.id, req.user._id.toString(), isAdmin);
  return ApiResponse.noContent(res);
});

const generateSlots = asyncHandler(async (req, res) => {
  const { restaurantId, tableId, date } = req.body;

  const restaurant = await restaurantService.findById(restaurantId);
  if (restaurant.ownerId !== req.user._id.toString() && req.user.role !== ROLES.ADMIN) {
    throw ApiError.forbidden('You do not own this restaurant');
  }

  const count = await restaurantService.generateDailySlots(restaurantId, tableId, date);
  return ApiResponse.created(res, { slotsGenerated: count }, `${count} time slots generated`);
});

module.exports = {
  createRestaurant,
  getAllRestaurants,
  getRestaurantById,
  getMyRestaurants,
  updateRestaurant,
  deleteRestaurant,
  generateSlots,
};