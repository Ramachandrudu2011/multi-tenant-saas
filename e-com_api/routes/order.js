const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    addOrder,
    getOrders,
    updateOrder,
    deleteOrder,
    getMyOrders,
} = require("../controllers/orderController");

router.post("/add", auth, addOrder);

router.get("/all", auth, getOrders);

router.get("/my-orders", auth, getMyOrders);

router.put("/update/:id", auth, updateOrder);

router.delete("/delete/:id", auth, deleteOrder);

module.exports = router;