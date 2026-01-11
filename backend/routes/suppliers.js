const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { addSupplier, getSuppliers } = require('../controllers/supplierController');

router.post('/', protect, admin, addSupplier);
router.get('/', protect, getSuppliers);

module.exports = router;