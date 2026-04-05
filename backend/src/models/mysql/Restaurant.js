const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');
const { RESTAURANT_STATUS } = require('../../config/constants');

const Restaurant = sequelize.define(
  'Restaurant',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    ownerId: {
      type: DataTypes.STRING(24),
      allowNull: false,
      comment: 'MongoDB ObjectId of the owner',
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: { len: [2, 150] },
    },
    slug: {
      type: DataTypes.STRING(180),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    cuisine: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
      comment: 'Array of cuisine types',
    },
    address: {
      type: DataTypes.JSON,
      allowNull: false,
      comment: '{ street, city, state, zipCode, country, lat, lng }',
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      validate: { isEmail: true },
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    coverImage: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    openingHours: {
      type: DataTypes.JSON,
      allowNull: false,
      comment: '{ monday: { open: "09:00", close: "22:00", isClosed: false }, ... }',
    },
    priceRange: {
      type: DataTypes.ENUM('$', '$$', '$$$', '$$$$'),
      allowNull: false,
      defaultValue: '$$',
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    averageRating: {
      type: DataTypes.DECIMAL(3, 2),
      defaultValue: 0.0,
      validate: { min: 0, max: 5 },
    },
    totalReviews: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(RESTAURANT_STATUS)),
      defaultValue: RESTAURANT_STATUS.ACTIVE,
    },
    features: {
      type: DataTypes.JSON,
      defaultValue: [],
      comment: '["wifi", "parking", "outdoor", "private_dining"]',
    },
    cancellationPolicy: {
      type: DataTypes.INTEGER,
      defaultValue: 24,
      comment: 'Hours before booking to cancel without penalty',
    },
  },
  {
    tableName: 'restaurants',
    indexes: [
      { fields: ['owner_id'] },
      { fields: ['status'] },
      { fields: ['slug'], unique: true },
      { fields: ['status', 'average_rating'] },
    ],
  }
);

module.exports = Restaurant;