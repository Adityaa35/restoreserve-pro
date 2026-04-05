const logger = require('../utils/logger');
const ApiError = require('../utils/ApiError');

const handleCastError = (err) => ApiError.badRequest(`Invalid value for field: ${err.path}`);
const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  return ApiError.conflict(`${field} already exists`);
};
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
  return ApiError.unprocessable('Validation failed', errors);
};
const handleJWTError = () => ApiError.unauthorized('Invalid token. Please log in again.');
const handleJWTExpiredError = () => ApiError.unauthorized('Token expired. Please log in again.');
const handleSequelizeValidationError = (err) => {
  const errors = err.errors.map((e) => ({ field: e.path, message: e.message }));
  return ApiError.unprocessable('Database validation failed', errors);
};
const handleSequelizeUniqueError = (err) => {
  const field = err.errors[0]?.path || 'field';
  return ApiError.conflict(`${field} already exists`);
};

const globalErrorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    if (err.name === 'CastError') error = handleCastError(err);
    else if (err.code === 11000) error = handleDuplicateKeyError(err);
    else if (err.name === 'ValidationError') error = handleValidationError(err);
    else if (err.name === 'JsonWebTokenError') error = handleJWTError();
    else if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();
    else if (err.name === 'SequelizeValidationError') error = handleSequelizeValidationError(err);
    else if (err.name === 'SequelizeUniqueConstraintError') error = handleSequelizeUniqueError(err);
    else {
      error = ApiError.internal(
        process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
      );
    }
  }

  if (process.env.NODE_ENV === 'development' || !error.isOperational) {
    logger.error({
      message: err.message,
      stack: err.stack,
      method: req.method,
      url: req.url,
      ip: req.ip,
      userId: req.user?.id || 'unauthenticated',
    });
  }

  return res.status(error.statusCode).json({
    success: false,
    statusCode: error.statusCode,
    message: error.message,
    ...(error.errors?.length > 0 && { errors: error.errors }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

const notFoundHandler = (req, res, next) => {
  next(ApiError.notFound(`Route ${req.originalUrl} not found`));
};

module.exports = { globalErrorHandler, notFoundHandler };