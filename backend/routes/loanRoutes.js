const express = require('express');
const router = express.Router();
const path = require('path');
const {
  getLoans,
  getLoan,
  createLoan,
  updateLoan,
  deleteLoan,
  returnLoan
} = require('../controllers/loanController');


router.get('/', getLoans);
router.post('/', createLoan); // Upload image
router.patch('/:id/return', (req, res, next) => {
  console.log("PATCH /api/loans/:id/return called with id =", req.params.id);
  next();
}, returnLoan);
router.get('/:id', getLoan);
router.put('/:id', updateLoan);
router.delete('/:id', deleteLoan);

module.exports = router;
