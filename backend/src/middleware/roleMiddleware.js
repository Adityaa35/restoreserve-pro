const ApiError = require('../utils/ApiError');

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (!roles.includes(req.user.role)) {
      return next(ApiError.forbidden(`Role '${req.user.role}' is not permitted to access this resource`));
    }
    next();
  };
};

const authorizeOwnerOrAdmin = (resourceOwnerId) => {
  return (req, res, next) => {
    const { ROLES } = require('../config/constants');
    if (!req.user) return next(ApiError.unauthorized());
    if (
      req.user.role === ROLES.ADMIN ||
      req.user._id.toString() === resourceOwnerId.toString()
    ) {
      return next();
    }
    return next(ApiError.forbidden('You do not have permission to perform this action'));
  };
};

module.exports = { authorize, authorizeOwnerOrAdmin };