const db = require("../config/db");

// ================= Add Order =================

exports.addOrder = (req, res) => {

  const {
    customer_name,
    product_name,
    quantity,
    total_price,
    status,
  } = req.body;

  const tenant_id = req.user.tenant_id;

  // Tenant ID required for tenant users
  if (req.user.role !== "admin" && !tenant_id) {
    return res.status(400).json({
      success: false,
      message: "Tenant ID not found",
    });
  }

  db.query(
    `INSERT INTO orders
    (tenant_id, customer_name, product_name, quantity, total_price, status)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      req.user.role === "admin" ? null : tenant_id,
      customer_name,
      product_name,
      quantity,
      total_price,
      status || "Pending",
    ],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Order Added Successfully",
      });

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