const express = require('express');
const router = express.Router();
const {
  getNotifs,
  getNotif,
  createNotif,
  updateNotif,
  deleteNotif,
  markAllNotifsAsSeen, // ⚡ ajouter la fonction du controller
} = require('../controllers/notifController');

router.get('/', getNotifs);
router.get('/:id', getNotif);
router.post('/', createNotif);
router.put('/:id', updateNotif);
router.delete('/:id', deleteNotif);

// ⚡ Endpoint pour marquer toutes les notifications comme vues
router.put("/markAsSeen", markAllNotifsAsSeen);

module.exports = router;
