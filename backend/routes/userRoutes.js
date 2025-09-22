const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Routes protégées
router.get(
  '/', 
  authMiddleware, 
  roleMiddleware(['admin', 'super-admin']), 
  userController.getUsers
);

router.get(
  '/:id', 
  authMiddleware, 
  roleMiddleware(['admin', 'super-admin', 'user']), // un user peut voir son propre profil
  userController.getUser
);

router.put(
  '/:id', 
  authMiddleware, 
  roleMiddleware(['admin', 'super-admin', 'user']), 
  userController.updateUser
);

router.delete(
  '/:id', 
  authMiddleware, 
  roleMiddleware(['super-admin']), // seul le super-admin peut supprimer un compte
  userController.deleteUser
);

module.exports = router;
