const cron = require("node-cron");
const Loan = require("../models/Loan");
const Notification = require("../models/Notification");

// Get all notifications of a user
const getUserNotifications = async (req, res) => {
  try {
    const { userId } = req.params;
    const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: "Error while fetching notifications" });
  }
};

// Count unread notifications
const getUnreadCount = async (req, res) => {
  try {
    const { userId } = req.params;
    const count = await Notification.countDocuments({ userId, isRead: false });
    res.json({ unread: count });
  } catch (err) {
    res.status(500).json({ error: "Error while counting notifications" });
  }
};

// Mark a notification as read
const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    await Notification.findByIdAndUpdate(id, { isRead: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Error while updating notification" });
  }
};

// Plannified tasks : every night
cron.schedule("0 0 * * *", async () => {
    console.log("Checking loan notifications...");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    try {
        const loans = await Loan.find({ status: "borrowed" }).populate("userId");

        for(const loan of loans) {
            const dueDate = new Date(loan.dateDue);
            dueDate.setHours(0, 0, 0, 0);

            const diffDays = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));

            let message = null;
            if (diffDays === 3) {
                message = `Your book "${loan.bookId}" is due back in 3 days.`;
            } else if (diffDays === 0) {
                message = `Your book "${loan.bookId}" is due today.`;
            } else if (diffDays < 0 && !loan.dateReturned) {
                message = `Delay: You should have returned "${loan.bookId}" on ${dueDate.toLocaleDateString()}.`;
            }

            if (message) {
                await Notification.create({
                    userId: loan.userId._id,
                    loanId: loan._id,
                    message,
                });
                console.log("Notification sent :", message);
            }
        }
        
    } catch (err) {
    console.error("Erreur dans le cron job :", err);
  }
});

module.exports = { getUserNotifications, getUnreadCount, markAsRead };