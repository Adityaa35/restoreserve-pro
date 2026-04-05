const express = require('express');
const router = express.Router({ mergeParams: true });
const tableController = require('../controllers/tableController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');

router.get('/', tableController.getRestaurantTables);

router.use(authenticate);

router.post('/', authorize(ROLES.OWNER, ROLES.ADMIN), tableController.createTable);
router.put('/:tableId', authorize(ROLES.OWNER, ROLES.ADMIN), tableController.updateTable);
router.delete('/:tableId', authorize(ROLES.OWNER, ROLES.ADMIN), tableController.deleteTable);

module.exports = router;