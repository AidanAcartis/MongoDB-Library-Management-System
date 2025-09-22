const express = require('express');
const router = express.Router();
const path = require('path');
const {
  getLoans,
  getLoan,
  createLoan,
  updateLoan,
  deleteLoan
} = require('../controllers/loanController');


router.get('/', getLoans);
router.get('/:id', getLoan);
router.post('/', createLoan); // Upload image
router.put('/:id', updateLoan);
router.delete('/:id', deleteLoan);

module.exports = router;
