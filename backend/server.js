require('dotenv').config();
const http = require('http');
const app = require('./src/app');
const connectMongoDB = require('./src/config/mongodb');
const { connectMySQL } = require('./src/config/mysql');
require('./src/models/mysql/index');
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectMongoDB();
    await connectMySQL();

    const server = http.createServer(app);

    server.listen(PORT, () => {
      logger.info(`🚀 RestoReserve Pro API running on port ${PORT} [${process.env.NODE_ENV}]`);
      logger.info(`📡 Health check: http://localhost:${PORT}/api/health`);
    });

    const gracefulShutdown = (signal) => {
      logger.info(`${signal} received. Graceful shutdown initiated...`);
      server.close(async () => {
        logger.info('HTTP server closed');
        const mongoose = require('mongoose');
        const { sequelize } = require('./src/config/mysql');
        await mongoose.connection.close();
        await sequelize.close();
        logger.info('Database connections closed');
        process.exit(0);
      });

      setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });

    process.on('uncaughtException', (err) => {
      logger.error('Uncaught Exception:', err);
      process.exit(1);
    });

    return server;
  } catch (err) {
    logger.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();