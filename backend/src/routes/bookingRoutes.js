const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { bookingValidators } = require('../middleware/validate');
const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { bookingLimiter } = require('../middleware/rateLimiter');
const { ROLES } = require('../config/constants');

router.use(authenticate);

router.get('/slots/available', bookingController.getAvailableSlots);
router.get('/my', bookingController.getMyBookings);
router.get('/:id', bookingController.getBookingById);

router.post(
  '/',
  authorize(ROLES.CUSTOMER, ROLES.ADMIN),
  bookingLimiter,
  bookingValidators.create,
  bookingController.createBooking
);

router.patch('/:id/cancel', bookingController.cancelBooking);

router.get(
  '/restaurant/:restaurantId',
  authorize(ROLES.OWNER, ROLES.ADMIN),
  bookingController.getRestaurantBookings
);

router.patch(
  '/:id/status',
  authorize(ROLES.OWNER, ROLES.ADMIN),
  bookingController.updateBookingStatus
);

module.exports = router;