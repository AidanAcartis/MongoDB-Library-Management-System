const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
  dateBorrowed: { type: Date, default: Date.now },
  dateDue: { type: Date, default: null }, 
  dateReturned: { type: Date, default: null }, 
  status: { type: String, enum: ['borrowed', 'returned', 'late', 'waiting'], default: 'waiting' },
});

module.exports = mongoose.model('Loan', loanSchema);
