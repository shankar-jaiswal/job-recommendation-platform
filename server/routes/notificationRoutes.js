const express = require("express");

const {
  getMyNotifications,
  markNotificationAsRead,
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Logged-in user can view their notifications
router.get("/", protect, getMyNotifications);

// Logged-in user can mark their notification as read
router.put("/:id/read", protect, markNotificationAsRead);

module.exports = router;