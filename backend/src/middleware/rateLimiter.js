const rateLimit = require('express-rate-limit');
const ApiError = require('../utils/ApiError');

const createLimiter = (windowMs, max, message) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: false,
    handler: (req, res, next) => next(new ApiError(429, message)),
  });

const globalLimiter = createLimiter(
  Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  Number(process.env.RATE_LIMIT_MAX) || 100,
  'Too many requests. Please try again later.'
);

const authLimiter = createLimiter(
  15 * 60 * 1000,
  Number(process.env.AUTH_RATE_LIMIT_MAX) || 10,
  'Too many authentication attempts. Please wait 15 minutes.'
);

const bookingLimiter = createLimiter(
  60 * 60 * 1000,
  20,
  'Booking limit reached. Please try again in an hour.'
);

module.exports = { globalLimiter, authLimiter, bookingLimiter };