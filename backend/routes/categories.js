const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { addCategory, getCategories, updateCategory, deleteCategory } = require('../controllers/categoryController');

router.post('/', protect, admin, addCategory);
router.get('/', protect, getCategories);
router.put('/:id', protect, admin, updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

module.exports = router;