const express = require("express");

const router = express.Router();

const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  createBulkUsers
} = require("../Contoller/UserController");

router.post("/users", createUser);

router.post("/users/bulk", createBulkUsers);

router.get("/users", getUsers);
 
router.get("/users/:id", getUserById);

router.put("/users/:id", updateUser); 

router.delete("/users/:id", deleteUser);

module.exports = router;