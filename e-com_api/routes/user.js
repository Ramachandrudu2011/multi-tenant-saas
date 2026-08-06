const express = require("express");
const router = express.Router();

const {
  addUser,
  getUsers,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

router.post("/add", addUser);

router.get("/all", getUsers);

router.put("/update/:id", updateUser);

router.delete("/delete/:id", deleteUser);

module.exports = router;