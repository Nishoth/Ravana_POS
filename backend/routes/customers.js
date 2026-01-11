const express = require('express');
const router = express.Router();
const { protect, checkPermission } = require('../middleware/auth'); // Ensure checkPermission is imported
const { addCustomer, getCustomers, updateCustomer } = require('../controllers/customerController');

router.post('/', protect, checkPermission('manage_users'), addCustomer);
router.get('/', protect, checkPermission('view_reports'), getCustomers);
router.put('/:id', protect, checkPermission('manage_users'), updateCustomer);

module.exports = router;