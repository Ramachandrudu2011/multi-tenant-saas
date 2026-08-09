const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    addUser,
    getUsers,
    updateUser,
    deleteUser,
} = require("../controllers/userController");


router.post("/add", auth, addUser);

router.get("/all", auth, getUsers);

router.put("/update/:id", auth, updateUser);

router.delete("/delete/:id", auth, deleteUser);


module.exports = router;