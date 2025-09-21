const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    dateBorrowed: { type: Date, default: Date.now },
    dateDue: Date,
    dateReturned: Date,
    status: { type: String, enum: ['borrowed', 'returned', 'late'], default: 'borrowed' }
});

module.exports = mongoose.model('Loan', loanSchema);