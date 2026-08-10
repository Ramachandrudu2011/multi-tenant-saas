const db = require("../config/db");

// ================= Add Product =================

exports.addProduct = (req, res) => {
    const {
        product_name,
        category,
        price,
        stock,
        status,
    } = req.body;

    const tenant_id = req.user.tenant_id;

    // Tenant ID required
    if (!tenant_id) {
        return res.status(400).json({
            success: false,
            message: "Tenant ID not found",
        });
    }

    db.query(
        `INSERT INTO products
        (tenant_id, product_name, category, price, stock, status)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            tenant_id,
            product_name,
            category,
            price,
            stock,
            status || "Active",
        ],
        (err, result) => {
            if (err) {
                console.log("ADD PRODUCT ERROR:", err);
                return res.status(500).json({
                    success: false,
                    message: "Failed to add product",
                });
            }

            res.status(201).json({
                success: true,
                message: "Product Added Successfully",
                productId: result.insertId,
            });
        }
    );
};


// ================= Get Products =================

exports.getProducts = (req, res) => {
    const tenant_id = req.user.tenant_id;

    if (!tenant_id) {
        return res.status(400).json({
            success: false,
            message: "Tenant ID not found",
        });
    }

    db.query(
        `SELECT * FROM products
         WHERE tenant_id = ?
         ORDER BY id DESC`,
        [tenant_id],
        (err, result) => {
            if (err) {
                console.log("GET PRODUCTS ERROR:", err);
                return res.status(500).json({
                    success: false,
                    message: "Failed to fetch products",
                });
            }

            res.json(result);
        }
    );
};


// ================= Update Product =================

exports.updateProduct = (req, res) => {
    const { id } = req.params;

    const {
        product_name,
        category,
        price,
        stock,
        status,
    } = req.body;

    const tenant_id = req.user.tenant_id;

    if (!tenant_id) {
        return res.status(400).json({
            success: false,
            message: "Tenant ID not found",
        });
    }

    db.query(
        `UPDATE products
         SET product_name = ?,
             category = ?,
             price = ?,
             stock = ?,
             status = ?
         WHERE id = ?
         AND tenant_id = ?`,
        [
            product_name,
            category,
            price,
            stock,
            status,
            id,
            tenant_id,
        ],
        (err, result) => {
            if (err) {
                console.log("UPDATE PRODUCT ERROR:", err);
                return res.status(500).json({
                    success: false,
                    message: "Failed to update product",
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found or access denied",
                });
            }

            res.json({
                success: true,
                message: "Product Updated Successfully",
            });
        }
    );
};


// ================= Delete Product =================

exports.deleteProduct = (req, res) => {
    const { id } = req.params;

    const tenant_id = req.user.tenant_id;

    if (!tenant_id) {
        return res.status(400).json({
            success: false,
            message: "Tenant ID not found",
        });
    }

    db.query(
        `DELETE FROM products
         WHERE id = ?
         AND tenant_id = ?`,
        [
            id,
            tenant_id,
        ],
        (err, result) => {
            if (err) {
                console.log("DELETE PRODUCT ERROR:", err);
                return res.status(500).json({
                    success: false,
                    message: "Failed to delete product",
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found or access denied",
                });
            }

            res.json({
                success: true,
                message: "Product Deleted Successfully",
            });
        }
    );
};

// ================= Customer Store Products =================

exports.getStoreProducts = (req, res) => {

    const tenant_id = req.user.tenant_id;

    if (!tenant_id) {
        return res.status(400).json({
            success: false,
            message: "Tenant ID not found",
        });
    }

    db.query(
        `SELECT
            id,
            product_name,
            category,
            price,
            stock,
            status
         FROM products
         WHERE tenant_id = ?
         AND status = 'Active'
         AND stock > 0
         ORDER BY id DESC`,
        [tenant_id],
        (err, result) => {

            if (err) {
                console.log("STORE PRODUCTS ERROR:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to fetch store products",
                });
            }

            res.json({
                success: true,
                products: result,
            });

        }
    );
};