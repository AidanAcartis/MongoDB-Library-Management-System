const Loan = require('../models/Loan');

// GET all loans (avec populate)
const getLoans = async (req, res) => {
  try {
    const loans = await Loan.find()
      .populate("bookId", "title author coverImage category") // champs utiles du livre
      .populate("userId", "name email firstname"); // champs utiles du user
    res.json(loans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single loan (avec populate)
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

    // on renvoie avec populate directement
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

module.exports = { getLoans, getLoan, createLoan, updateLoan, deleteLoan };
