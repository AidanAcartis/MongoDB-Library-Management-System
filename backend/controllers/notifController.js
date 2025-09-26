const Notif = require('../models/Notif');

// GET all notifs
const getNotifs = async (req, res) => {
  try {
    const notifs = await Notif.find()
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");
    res.json(notifs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single notif
const getNotif = async (req, res) => {
  try {
    const notif = await Notif.findById(req.params.id)
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");

    if (!notif) return res.status(404).json({ message: 'Notif not found' });
    res.json(notif);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create notif
const createNotif = async (req, res) => {
  try {
    const newNotif = new Notif({ ...req.body });
    await newNotif.save();

    const populatedNotif = await Notif.findById(newNotif._id)
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");

    res.status(201).json(populatedNotif);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update notif
const updateNotif = async (req, res) => {
  try {
    const updatedNotif = await Notif.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true }
    )
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");

    if (!updatedNotif) return res.status(404).json({ message: 'Notif not found' });
    res.json(updatedNotif);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE notif
const deleteNotif = async (req, res) => {
  try {
    const deleted = await Notif.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Notif not found' });
    res.json({ message: 'Notif deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ⚡ PUT mark all notifs as seen
const markAllNotifsAsSeen = async (req, res) => {
  try {
    await Notif.updateMany(
      { confirmation: "unseen" },
      { $set: { confirmation: "confirmed" } } // ⚡ Utiliser 'confirmed' au lieu de 'seen'
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
  getNotifs,
  getNotif,
  createNotif,
  updateNotif,
  deleteNotif,
  markAllNotifsAsSeen, // ⚡ exporter
};
