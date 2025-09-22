const express = require('express');
const router = express.Router();
const path = require('path');
const {
  getNotifs,
  getNotif,
  createNotif,
  updateNotif,
  deleteNotif
} = require('../controllers/notifController');


router.get('/', getNotifs);
router.get('/:id', getNotif);
router.post('/', createNotif); // Upload image
router.put('/:id', updateNotif);
router.delete('/:id', deleteNotif);

module.exports = router;

