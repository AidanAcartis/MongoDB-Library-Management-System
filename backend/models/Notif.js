const mongoose = require('mongoose');

const notifSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
  dateBorrowed: { type: Date, default: Date.now },
  dateDue: { type: Date },
  dateReturned: { type: Date, default: null }, 
  confirmation: { type: String, enum: ['confirmed', 'rejected', 'unseen'], default: 'unseen' },
});

module.exports = mongoose.model('Notif', notifSchema);

