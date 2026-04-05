const { validationResult, body, param, query } = require('express-validator');
const ApiError = require('../utils/ApiError');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((e) => ({
      field: e.path,
      message: e.msg,
      value: e.value,
    }));
    return next(ApiError.unprocessable('Validation failed', formattedErrors));
  }
  next();
};

const authValidators = {
  register: [
    body('firstName').trim().notEmpty().withMessage('First name is required').isLength({ max: 50 }),
    body('lastName').trim().notEmpty().withMessage('Last name is required').isLength({ max: 50 }),
    body('email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
      .withMessage('Password must contain uppercase, lowercase, number, and special character'),
    body('phone').optional().isMobilePhone().withMessage('Invalid phone number'),
    body('role')
      .optional()
      .isIn(['customer', 'owner'])
      .withMessage('Role must be customer or owner'),
    validate,
  ],
  login: [
    body('email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required'),
    validate,
  ],
};

const restaurantValidators = {
  create: [
    body('name').trim().notEmpty().withMessage('Restaurant name is required').isLength({ max: 150 }),
    body('cuisine').isArray({ min: 1 }).withMessage('At least one cuisine type required'),
    body('address').isObject().withMessage('Address is required'),
    body('address.street').notEmpty().withMessage('Street is required'),
    body('address.city').notEmpty().withMessage('City is required'),
    body('address.country').notEmpty().withMessage('Country is required'),
    body('phone').notEmpty().withMessage('Phone is required'),
    body('openingHours').isObject().withMessage('Opening hours are required'),
    body('priceRange').isIn(['$', '$$', '$$$', '$$$$']).withMessage('Invalid price range'),
    validate,
  ],
};

const bookingValidators = {
  create: [
    body('restaurantId').notEmpty().isUUID().withMessage('Valid restaurant ID required'),
    body('tableId').notEmpty().isUUID().withMessage('Valid table ID required'),
    body('slotId').notEmpty().isUUID().withMessage('Valid slot ID required'),
    body('date')
      .notEmpty()
      .matches(/^\d{4}-\d{2}-\d{2}$/)
      .withMessage('Date must be in YYYY-MM-DD format')
      .custom((val) => {
        const date = new Date(val);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (date < today) throw new Error('Date cannot be in the past');
        const maxDate = new Date();
        maxDate.setDate(maxDate.getDate() + 30);
        if (date > maxDate) throw new Error('Cannot book more than 30 days in advance');
        return true;
      }),
    body('guestCount').isInt({ min: 1, max: 50 }).withMessage('Guest count must be between 1-50'),
    body('guestInfo.name').notEmpty().withMessage('Guest name is required'),
    body('guestInfo.email').isEmail().withMessage('Valid guest email required'),
    body('guestInfo.phone').notEmpty().withMessage('Guest phone is required'),
    body('specialRequests').optional().isLength({ max: 500 }),
    validate,
  ],
};

module.exports = { validate, authValidators, restaurantValidators, bookingValidators };