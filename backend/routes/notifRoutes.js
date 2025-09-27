const express = require('express');
const router = express.Router();
const {
  getNotifs,
  getNotif,
  createNotif,
  updateNotif,
  deleteNotif,
  markAllNotifsAsSeen, 
} = require('../controllers/notifController');

router.get('/', getNotifs);
router.get('/:id', getNotif);
router.post('/', createNotif);
router.put('/:id', updateNotif);
router.delete('/:id', deleteNotif);
router.put("/markAsSeen", markAllNotifsAsSeen);

module.exports = router;
