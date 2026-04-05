const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const ApiError = require('./ApiError');

const generateAccessToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m',
    issuer: 'restoreserve-pro',
    audience: 'restoreserve-client',
  });
};

const generateRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d',
    issuer: 'restoreserve-pro',
    audience: 'restoreserve-client',
  });
};

const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_ACCESS_SECRET, {
      issuer: 'restoreserve-pro',
      audience: 'restoreserve-client',
    });
  } catch (err) {
    if (err.name === 'TokenExpiredError') throw ApiError.unauthorized('Access token expired');
    if (err.name === 'JsonWebTokenError') throw ApiError.unauthorized('Invalid access token');
    throw ApiError.unauthorized('Token verification failed');
  }
};

const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET, {
      issuer: 'restoreserve-pro',
      audience: 'restoreserve-client',
    });
  } catch (err) {
    if (err.name === 'TokenExpiredError') throw ApiError.unauthorized('Refresh token expired');
    if (err.name === 'JsonWebTokenError') throw ApiError.unauthorized('Invalid refresh token');
    throw ApiError.unauthorized('Refresh token verification failed');
  }
};

const generateTokenPair = (payload) => ({
  accessToken: generateAccessToken(payload),
  refreshToken: generateRefreshToken(payload),
});

const generateCryptoToken = () => crypto.randomBytes(40).toString('hex');

const setRefreshTokenCookie = (res, token) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/api/auth/refresh',
  });
};

const clearRefreshTokenCookie = (res) => {
  res.clearCookie('refreshToken', { path: '/api/auth/refresh' });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  generateTokenPair,
  verifyAccessToken,
  verifyRefreshToken,
  generateCryptoToken,
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
};