const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
    getStoreProducts,
} = require("../controllers/productController");


// ================= Tenant Product Management =================

router.post("/add", auth, addProduct);

router.get("/all", auth, getProducts);

router.put("/update/:id", auth, updateProduct);

router.delete("/delete/:id", auth, deleteProduct);


// ================= Customer Store =================

router.get("/store", auth, getStoreProducts);


module.exports = router;