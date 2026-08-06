const express = require("express");
const router = express.Router();

const {
  addOrder,
  getOrders,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");

router.post("/add", addOrder);
router.get("/all", getOrders);
router.put("/update/:id", updateOrder);
router.delete("/delete/:id", deleteOrder);

module.exports = router;