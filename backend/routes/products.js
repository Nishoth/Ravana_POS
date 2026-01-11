const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { addProduct, getProducts, updateProduct, deleteProduct } = require('../controllers/productController');

router.post('/', protect, admin, addProduct);
router.get('/', protect, getProducts);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;