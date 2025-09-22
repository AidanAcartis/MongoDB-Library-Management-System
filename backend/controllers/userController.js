const User = require('../models/User');
const bcrypt = require('bcrypt');

// GET all users (admin only)
const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// GET single user by id
const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// UPDATE user (admin or self)
const updateUser = async (req, res) => {
    try {
        const userData = { ...req.body };
        if (userData.password) {
            // hash password
            userData.password = await bcrypt.hash(userData.password, 10);
        }
        const updatedUser = await User.findByIdAndUpdate(req.params.id, userData, { new: true });
        res.json(updatedUser);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};


// DELETE user (admin only)
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getUsers, getUser, updateUser, deleteUser };