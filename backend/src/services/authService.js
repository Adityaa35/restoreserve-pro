const crypto = require('crypto');
const User = require('../models/mongo/User');
const RefreshToken = require('../models/mongo/RefreshToken');
const { generateTokenPair, verifyRefreshToken } = require('../utils/tokenUtils');
const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');

class AuthService {
  async register({ firstName, lastName, email, password, phone, role = 'customer' }) {
    const existingUser = await User.findOne({ email });
    if (existingUser) throw ApiError.conflict('User with this email already exists');

    const user = await User.create({ firstName, lastName, email, password, phone, role });
    const tokenFamily = crypto.randomUUID();
    const tokenPayload = { id: user._id, role: user.role, email: user.email };
    const { accessToken, refreshToken } = generateTokenPair(tokenPayload);

    await this._storeRefreshToken(user._id, refreshToken, tokenFamily);
    return { user, accessToken, refreshToken };
  }

  async login({ email, password, userAgent, ipAddress }) {
    const user = await User.findOne({ email, isActive: true }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const tokenFamily = crypto.randomUUID();
    const tokenPayload = { id: user._id, role: user.role, email: user.email };
    const { accessToken, refreshToken } = generateTokenPair(tokenPayload);

    await this._storeRefreshToken(user._id, refreshToken, tokenFamily, userAgent, ipAddress);
    user.lastLoginAt = new Date();
    await user.save({ validateBeforeSave: false });

    return { user, accessToken, refreshToken };
  }

  async refreshTokens(incomingRefreshToken, userAgent, ipAddress) {
    const decoded = verifyRefreshToken(incomingRefreshToken);

    const storedToken = await RefreshToken.findOne({
      token: incomingRefreshToken,
      userId: decoded.id,
    });

    if (!storedToken) {
      await RefreshToken.revokeAllForUser(decoded.id);
      logger.warn(`Refresh token reuse detected for user: ${decoded.id}`);
      throw ApiError.unauthorized('Token reuse detected. All sessions revoked.');
    }

    if (storedToken.isRevoked) {
      await RefreshToken.revokeFamily(storedToken.family);
      throw ApiError.unauthorized('Token has been revoked');
    }

    if (storedToken.expiresAt < new Date()) {
      throw ApiError.unauthorized('Refresh token expired');
    }

    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) throw ApiError.unauthorized('User not found or inactive');

    await storedToken.updateOne({ isRevoked: true });

    const tokenPayload = { id: user._id, role: user.role, email: user.email };
    const { accessToken, refreshToken } = generateTokenPair(tokenPayload);

    await this._storeRefreshToken(user._id, refreshToken, storedToken.family, userAgent, ipAddress);

    return { user, accessToken, refreshToken };
  }

  async logout(refreshToken) {
    if (refreshToken) {
      const stored = await RefreshToken.findOne({ token: refreshToken });
      if (stored) {
        await stored.updateOne({ isRevoked: true });
      }
    }
    return true;
  }

  async logoutAll(userId) {
    await RefreshToken.revokeAllForUser(userId);
    return true;
  }

  async _storeRefreshToken(userId, token, family, userAgent = null, ipAddress = null) {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    return RefreshToken.create({ userId, token, family, userAgent, ipAddress, expiresAt });
  }
}

module.exports = new AuthService();