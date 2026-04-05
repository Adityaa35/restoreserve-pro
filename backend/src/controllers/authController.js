const authService = require('../services/authService');
const ApiResponse = require('../utils/ApiResponse');
const { setRefreshTokenCookie, clearRefreshTokenCookie } = require('../utils/tokenUtils');

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, phone, role } = req.body;
  const { user, accessToken, refreshToken } = await authService.register({
    firstName, lastName, email, password, phone, role,
  });

  setRefreshTokenCookie(res, refreshToken);

  return ApiResponse.created(res, {
    user: user.toSafeObject(),
    accessToken,
  }, 'Account created successfully');
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await authService.login({
    email,
    password,
    userAgent: req.get('User-Agent'),
    ipAddress: req.ip,
  });

  setRefreshTokenCookie(res, refreshToken);

  return ApiResponse.success(res, {
    user: user.toSafeObject(),
    accessToken,
  }, 'Logged in successfully');
});

const refreshTokens = asyncHandler(async (req, res) => {
  const incomingToken = req.cookies?.refreshToken || req.body?.refreshToken;
  if (!incomingToken) {
    return res.status(401).json({ success: false, message: 'Refresh token not provided' });
  }

  const { user, accessToken, refreshToken } = await authService.refreshTokens(
    incomingToken,
    req.get('User-Agent'),
    req.ip
  );

  setRefreshTokenCookie(res, refreshToken);

  return ApiResponse.success(res, {
    user: user.toSafeObject(),
    accessToken,
  }, 'Tokens refreshed');
});

const logout = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;
  await authService.logout(refreshToken);
  clearRefreshTokenCookie(res);
  return ApiResponse.success(res, null, 'Logged out successfully');
});

const logoutAll = asyncHandler(async (req, res) => {
  await authService.logoutAll(req.user._id);
  clearRefreshTokenCookie(res);
  return ApiResponse.success(res, null, 'Logged out from all devices');
});

const getMe = asyncHandler(async (req, res) => {
  return ApiResponse.success(res, { user: req.user.toSafeObject() });
});

module.exports = { register, login, refreshTokens, logout, logoutAll, getMe };