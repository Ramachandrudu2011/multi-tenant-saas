const db = require("../config/db");

// ================= Add Product =================

exports.addProduct = (req, res) => {

    const { product_name, category, price, stock, status } = req.body;

    db.query(
        `INSERT INTO products
        (product_name,category,price,stock,status)
        VALUES (?,?,?,?,?)`,
        [
            product_name,
            category,
            price,
            stock,
            status || "Active",
        ],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                success: true,
                message: "Product Added Successfully",
            });

        }
    );

};

// ================= Get Products =================

exports.getProducts = (req, res) => {

    db.query(
        "SELECT * FROM products ORDER BY id DESC",
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json(result);

        }
    );

};

// ================= Update Product =================

exports.updateProduct = (req, res) => {

    const { id } = req.params;

    const { product_name, category, price, stock, status } = req.body;

    db.query(
        `UPDATE products
         SET product_name=?,
             category=?,
             price=?,
             stock=?,
             status=?
         WHERE id=?`,
        [
            product_name,
            category,
            price,
            stock,
            status,
            id,
        ],
        (err) => {

            if (err) return res.status(500).json(err);

            res.json({
                success: true,
                message: "Product Updated",
            });

        }
    );

};

// ================= Delete Product =================

exports.deleteProduct = (req, res) => {

    db.query(
        "DELETE FROM products WHERE id=?",
        [req.params.id],
        (err) => {

            if (err) return res.status(500).json(err);

            res.json({
                success: true,
                message: "Product Deleted",
            });

        }
    );

};