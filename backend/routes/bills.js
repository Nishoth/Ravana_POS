

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { createBill, getBills } = require('../controllers/billController');
const { generateInvoicePDF } = require('../controllers/pdfController');

router.post('/', protect, createBill);
router.get('/', protect, getBills);
router.get('/:billId/pdf', protect, generateInvoicePDF);
// router.get('/filtered', protect, getFilteredBills);

module.exports = router;