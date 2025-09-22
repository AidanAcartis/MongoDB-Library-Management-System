const Notif = require('../models/Notif');

// GET all notif (avec populate)
const getNotifs = async (req, res) => {
  try {
    const notifs = await Notif.find()
      .populate("bookId", "title author coverImage category") // champs utiles du livre
      .populate("userId", "name email firstname"); // champs utiles du user
    res.json(notifs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single notif (avec populate)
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

// POST create Notif
const createNotif = async (req, res) => {
  try {
    const notifData = { ...req.body };
    const newNotif = new Notif(notifData);
    await newNotif.save();

    // on renvoie avec populate directement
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
    const notifData = { ...req.body };
    const updatedNotif = await Notif.findByIdAndUpdate(req.params.id, notifData, { new: true })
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

module.exports = { getNotifs, getNotif, createNotif, updateNotif, deleteNotif };
