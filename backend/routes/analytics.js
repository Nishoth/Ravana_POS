// //09
// const express = require('express');
// const router = express.Router();
// const { protect, admin } = require('../middleware/auth');
// const { getAnalytics } = require('../controllers/analyticsController');

// router.get('/', protect, admin, getAnalytics);

// module.exports = router;

//new
const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { getAnalytics } = require('../controllers/analyticsController');

router.get('/', protect, admin, getAnalytics);

module.exports = router;