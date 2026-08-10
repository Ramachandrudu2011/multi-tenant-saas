const db = require("../config/db");

// ================= Add Order =================

exports.addOrder = (req, res) => {

    const {
        product_id,
        customer_name,
        quantity,
        status,
    } = req.body;


    if (!product_id) {
        return res.status(400).json({
            success: false,
            message: "Product ID is required",
        });
    }


    if (!quantity || quantity < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid quantity",
        });
    }


    // Customer ke liye product se tenant identify hoga
    db.query(
        `SELECT
            id,
            tenant_id,
            product_name,
            price,
            stock
         FROM products
         WHERE id = ?
         AND status = 'Active'`,
        [product_id],
        (err, productResult) => {

            if (err) {
                console.log("PRODUCT FETCH ERROR:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to fetch product",
                });
            }


            if (productResult.length === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found",
                });

            }


            const product = productResult[0];


            // Stock check
            if (product.stock < quantity) {

                return res.status(400).json({
                    success: false,
                    message: "Insufficient stock",
                });

            }


            const total_price =
                Number(product.price) * Number(quantity);


            const tenant_id = product.tenant_id;


            if (!tenant_id) {

                return res.status(400).json({
                    success: false,
                    message: "Product is not linked to a tenant",
                });

            }


            // Create Order
            db.query(
                `INSERT INTO orders
                (
                    tenant_id,
                    customer_name,
                    product_name,
                    quantity,
                    total_price,
                    status
                )
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    tenant_id,
                    customer_name,
                    product.product_name,
                    quantity,
                    total_price,
                    status || "Pending",
                ],
                (err, result) => {

                    if (err) {

                        console.log(
                            "ADD ORDER ERROR:",
                            err
                        );

                        return res.status(500).json({
                            success: false,
                            message: "Failed to create order",
                        });

                    }


                    // Stock reduce
                    db.query(
                        `UPDATE products
                         SET stock = stock - ?
                         WHERE id = ?`,
                        [
                            quantity,
                            product_id,
                        ],
                        (stockErr) => {

                            if (stockErr) {

                                console.log(
                                    "STOCK UPDATE ERROR:",
                                    stockErr
                                );

                            }


                            res.status(201).json({

                                success: true,

                                message:
                                    "Order Created Successfully",

                                orderId:
                                    result.insertId,
                            });
                        }
                    );
                }
            );
        }
    );
};
// ================= Get Orders =================

exports.getOrders = (req, res) => {

  // Admin can see all orders
  if (req.user.role === "admin") {

    db.query(
      "SELECT * FROM orders ORDER BY id DESC",
      (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

      }
    );

    return;
  }

  // Tenant can see only own orders
  const tenant_id = req.user.tenant_id;

  if (!tenant_id) {
    return res.status(400).json({
      success: false,
      message: "Tenant ID not found",
    });
  }

  db.query(
    "SELECT * FROM orders WHERE tenant_id=? ORDER BY id DESC",
    [tenant_id],
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json(result);

    }
  );
};


// ================= Update Order =================

exports.updateOrder = (req, res) => {

  const { id } = req.params;

  const {
    customer_name,
    product_name,
    quantity,
    total_price,
    status,
  } = req.body;

  // Admin can update any order
  if (req.user.role === "admin") {

    db.query(
      `UPDATE orders
       SET
       customer_name=?,
       product_name=?,
       quantity=?,
       total_price=?,
       status=?
       WHERE id=?`,
      [
        customer_name,
        product_name,
        quantity,
        total_price,
        status,
        id,
      ],
      (err) => {

        if (err) return res.status(500).json(err);

        res.json({
          success: true,
          message: "Order Updated Successfully",
        });

      }
    );

    return;
  }

  // Tenant can update only own order
  const tenant_id = req.user.tenant_id;

  if (!tenant_id) {
    return res.status(400).json({
      success: false,
      message: "Tenant ID not found",
    });
  }

  db.query(
    `UPDATE orders
     SET
     customer_name=?,
     product_name=?,
     quantity=?,
     total_price=?,
     status=?
     WHERE id=? AND tenant_id=?`,
    [
      customer_name,
      product_name,
      quantity,
      total_price,
      status,
      id,
      tenant_id,
    ],
    (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Order not found or access denied",
        });
      }

      res.json({
        success: true,
        message: "Order Updated Successfully",
      });

    }
  );
};


// ================= Delete Order =================

exports.deleteOrder = (req, res) => {

  const { id } = req.params;

  // Admin can delete any order
  if (req.user.role === "admin") {

    db.query(
      "DELETE FROM orders WHERE id=?",
      [id],
      (err) => {

        if (err) return res.status(500).json(err);

        res.json({
          success: true,
          message: "Order Deleted Successfully",
        });

      }
    );

    return;
  }

  // Tenant can delete only own order
  const tenant_id = req.user.tenant_id;

  if (!tenant_id) {
    return res.status(400).json({
      success: false,
      message: "Tenant ID not found",
    });
  }

  db.query(
    "DELETE FROM orders WHERE id=? AND tenant_id=?",
    [id, tenant_id],
    (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Order not found or access denied",
        });
      }

      res.json({
        success: true,
        message: "Order Deleted Successfully",
      });

    }
  );
};


// ================= Customer My Orders =================

exports.getMyOrders = (req, res) => {

    const customer_id = req.user.id;

    if (!customer_id) {
        return res.status(400).json({
            success: false,
            message: "Customer ID not found",
        });
    }

    db.query(
        `SELECT
            id,
            product_name,
            quantity,
            total_price,
            status,
            created_at
         FROM orders
         WHERE customer_id = ?
         ORDER BY id DESC`,
        [customer_id],
        (err, result) => {

            if (err) {
                console.log("MY ORDERS ERROR:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to fetch orders",
                });
            }

            res.json({
                success: true,
                orders: result,
            });

        }
    );
};

// ================= Customer My Orders =================

exports.getMyOrders = (req, res) => {

    const customer_id = req.user.id;

    if (!customer_id) {
        return res.status(400).json({
            success: false,
            message: "Customer ID not found",
        });
    }

    db.query(
        `SELECT
            id,
            product_name,
            quantity,
            total_price,
            status,
            created_at
         FROM orders
         WHERE customer_id = ?
         ORDER BY id DESC`,
        [customer_id],
        (err, result) => {

            if (err) {

                console.log("MY ORDERS ERROR:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to fetch orders",
                });

            }

            res.json({
                success: true,
                orders: result,
            });

        }
    );
};