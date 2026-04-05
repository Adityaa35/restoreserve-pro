const { Sequelize } = require('sequelize');
const logger = require('../utils/logger');

const sequelize = new Sequelize(
  process.env.MYSQL_DB,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT) || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? (msg) => logger.debug(msg) : false,
    pool: {
      max: 10,
      min: 2,
      acquire: 30000,
      idle: 10000,
    },
    define: {
      underscored: true,
      timestamps: true,
      paranoid: true,
    },
    timezone: '+00:00',
  }
);

const connectMySQL = async () => {
  try {
    await sequelize.authenticate();
    logger.info('MySQL connected successfully');

    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true });
      logger.info('MySQL models synchronized (alter mode)');
    }
  } catch (err) {
    logger.error('MySQL connection error:', err.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectMySQL };