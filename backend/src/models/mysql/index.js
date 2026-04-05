const Restaurant = require('./Restaurant');
const Table = require('./Table');
const TimeSlot = require('./TimeSlot');

Restaurant.hasMany(Table, {
  foreignKey: 'restaurantId',
  as: 'tables',
  onDelete: 'CASCADE',
});
Table.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

Restaurant.hasMany(TimeSlot, {
  foreignKey: 'restaurantId',
  as: 'timeSlots',
  onDelete: 'CASCADE',
});
TimeSlot.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

Table.hasMany(TimeSlot, {
  foreignKey: 'tableId',
  as: 'timeSlots',
  onDelete: 'CASCADE',
});
TimeSlot.belongsTo(Table, { foreignKey: 'tableId', as: 'table' });

module.exports = { Restaurant, Table, TimeSlot };