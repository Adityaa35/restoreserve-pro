const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/restaurantController');
const { restaurantValidators } = require('../middleware/validate');
const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');

router.get('/', restaurantController.getAllRestaurants);
router.get('/:id', restaurantController.getRestaurantById);

router.use(authenticate);

router.post(
  '/',
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restaurantValidators.create,
  restaurantController.createRestaurant
);

router.get(
  '/owner/mine',
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restaurantController.getMyRestaurants
);

router.put(
  '/:id',
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restaurantController.updateRestaurant
);

router.delete(
  '/:id',
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restaurantController.deleteRestaurant
);

router.post(
  '/slots/generate',
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restaurantController.generateSlots
);

module.exports = router;