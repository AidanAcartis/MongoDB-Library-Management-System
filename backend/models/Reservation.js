const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dateReserved: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'fulfilled', 'cancelled'],
    default: 'pending'
  },
  // optionnel : date de disponibilité estimée si le livre est emprunté
  expectedAvailableDate: {
    type: Date
  }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);
