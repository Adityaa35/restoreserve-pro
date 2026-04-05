const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');
const { TABLE_STATUS } = require('../../config/constants');

const Table = sequelize.define(
  'Table',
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
    tableNumber: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 50 },
    },
    minCapacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(TABLE_STATUS)),
      defaultValue: TABLE_STATUS.AVAILABLE,
    },
    location: {
      type: DataTypes.ENUM('indoor', 'outdoor', 'bar', 'private', 'rooftop'),
      defaultValue: 'indoor',
    },
    features: {
      type: DataTypes.JSON,
      defaultValue: [],
      comment: '["window", "corner", "accessible"]',
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'tables',
    indexes: [
      { fields: ['restaurant_id'] },
      { fields: ['restaurant_id', 'status'] },
      { fields: ['restaurant_id', 'is_active'] },
      {
        unique: true,
        fields: ['restaurant_id', 'table_number'],
        where: { deleted_at: null },
      },
    ],
  }
);

module.exports = Table;