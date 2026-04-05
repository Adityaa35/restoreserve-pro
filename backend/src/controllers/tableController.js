const { randomUUID } = require('crypto');
const { Table, Restaurant } = require('../models/mysql');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const { ROLES } = require('../config/constants');

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const createTable = asyncHandler(async (req, res) => {
  const { restaurantId } = req.params;
  const restaurant = await Restaurant.findByPk(restaurantId);
  if (!restaurant) throw ApiError.notFound('Restaurant not found');

  if (restaurant.ownerId !== req.user._id.toString() && req.user.role !== ROLES.ADMIN) {
    throw ApiError.forbidden('Not your restaurant');
  }

  const table = await Table.create({ ...req.body, restaurantId, id: randomUUID() });
  await Restaurant.increment('capacity', { by: req.body.capacity, where: { id: restaurantId } });

  return ApiResponse.created(res, { table }, 'Table added successfully');
});

const getRestaurantTables = asyncHandler(async (req, res) => {
  const { restaurantId } = req.params;
  const tables = await Table.findAll({
    where: { restaurantId, isActive: true },
    order: [['table_number', 'ASC']],
  });
  return ApiResponse.success(res, { tables });
});

const updateTable = asyncHandler(async (req, res) => {
  const table = await Table.findByPk(req.params.tableId);
  if (!table) throw ApiError.notFound('Table not found');

  const restaurant = await Restaurant.findByPk(table.restaurantId);
  if (restaurant.ownerId !== req.user._id.toString() && req.user.role !== ROLES.ADMIN) {
    throw ApiError.forbidden('Not your restaurant');
  }

  const oldCapacity = table.capacity;
  await table.update(req.body);

  if (req.body.capacity && req.body.capacity !== oldCapacity) {
    const diff = req.body.capacity - oldCapacity;
    await Restaurant.increment('capacity', { by: diff, where: { id: table.restaurantId } });
  }

  return ApiResponse.success(res, { table: await table.reload() }, 'Table updated');
});

const deleteTable = asyncHandler(async (req, res) => {
  const table = await Table.findByPk(req.params.tableId);
  if (!table) throw ApiError.notFound('Table not found');

  const restaurant = await Restaurant.findByPk(table.restaurantId);
  if (restaurant.ownerId !== req.user._id.toString() && req.user.role !== ROLES.ADMIN) {
    throw ApiError.forbidden('Not your restaurant');
  }

  await table.update({ isActive: false });
  await Restaurant.decrement('capacity', { by: table.capacity, where: { id: table.restaurantId } });

  return ApiResponse.noContent(res);
});

module.exports = { createTable, getRestaurantTables, updateTable, deleteTable };