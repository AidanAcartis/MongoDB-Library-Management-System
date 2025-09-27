const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");
const {
    getUserNotifications,
    getUnreadCount,
    markAsRead
} = require("../controllers/notificationController");

// PATCH : Mark as read
router.patch("/:id/read", async (req, res) => {
  try {
    const notif = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!notif) return res.status(404).json({ message: "Notification not found" });
    res.json(notif);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const notifs = await Notification.find({ userId: req.params.userId })
      .sort({ date: -1 });
    res.json(notifs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all notifications from a user
router.get("/:userId", getUserNotifications);

// GET number of unread notifications
router.get("/:userId/unread", getUnreadCount);

// PATCH mark a notification as read
router.patch("/:id/read", markAsRead);

module.exports = router;
