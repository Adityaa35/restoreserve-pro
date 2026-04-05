const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');

const TimeSlot = sequelize.define(
  'TimeSlot',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    restaurantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'restaurants', key: 'id' },
    },
    tableId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'tables', key: 'id' },
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    isBooked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isBlocked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      comment: 'Manually blocked by owner',
    },
    bookingId: {
      type: DataTypes.STRING(36),
      allowNull: true,
      comment: 'MongoDB booking ObjectId',
    },
    blockedReason: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: 'time_slots',
    indexes: [
      { fields: ['restaurant_id', 'date'] },
      { fields: ['table_id', 'date'] },
      { fields: ['restaurant_id', 'table_id', 'date'] },
      {
        unique: true,
        fields: ['table_id', 'date', 'start_time'],
        where: { deleted_at: null },
      },
    ],
  }
);

module.exports = TimeSlot;