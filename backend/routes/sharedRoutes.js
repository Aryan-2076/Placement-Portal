const express = require('express');
const router = express.Router();
const { getNotifications, markAsRead } = require('../controllers/sharedController');
const { protect } = require('../middleware/authMiddleware');

router.get('/notifications', protect, getNotifications);
router.put('/notifications/:notificationId', protect, markAsRead);

module.exports = router;
