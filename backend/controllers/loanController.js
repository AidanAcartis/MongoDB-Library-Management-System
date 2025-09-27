const Loan = require('../models/Loan');

// GET all loans (with populate)
const getLoans = async (req, res) => {
  try {
    const loans = await Loan.find()
      .populate("bookId", "title author coverImage category") 
      .populate("userId", "name email firstname"); 
    res.json(loans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single loan (with populate)
const getLoan = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id)
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");

    if (!loan) return res.status(404).json({ message: 'Loan not found' });
    res.json(loan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create Loan
const createLoan = async (req, res) => {
  try {
    const loanData = { ...req.body };
    const newLoan = new Loan(loanData);
    await newLoan.save();

    // we return with populate directly
    const populatedLoan = await Loan.findById(newLoan._id)
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");

    res.status(201).json(populatedLoan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update loan
const updateLoan = async (req, res) => {
  try {
    const loanData = { ...req.body };
    const updatedLoan = await Loan.findByIdAndUpdate(req.params.id, loanData, { new: true })
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");

    if (!updatedLoan) return res.status(404).json({ message: 'Loan not found' });
    res.json(updatedLoan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE loan
const deleteLoan = async (req, res) => {
  try {
    const deleted = await Loan.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Loan not found' });

    res.json({ message: 'Loan deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH return loan
const returnLoan = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);
    if (!loan) return res.status(404).json({ message: 'Loan not found' });

    // update status and return date
    loan.status = "returned";
    loan.dateReturned = new Date();
    await loan.save();

    const populatedLoan = await Loan.findById(loan._id)
      .populate("bookId", "title author coverImage category")
      .populate("userId", "name email firstname");

    res.json(populatedLoan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getLoans, getLoan, createLoan, updateLoan, deleteLoan, returnLoan };
