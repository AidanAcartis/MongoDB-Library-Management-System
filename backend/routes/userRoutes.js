const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

// Get all users (admin only)
router.get(
  "/",
  authMiddleware,
  roleMiddleware(["admin", "super-admin"]),
  userController.getUsers
);

// Get a user by ID
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin", "super-admin", "user"]),
  userController.getUser
);

// Update a user
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin", "super-admin", "user"]),
  userController.updateUser
);

// Delete an user
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["super-admin"]),
  userController.deleteUser
);

module.exports = router;
