const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.post("/add", auth, addProduct);

router.get("/all", auth, getProducts);

router.put("/update/:id", auth, updateProduct);

router.delete("/delete/:id", auth, deleteProduct);

module.exports = router;