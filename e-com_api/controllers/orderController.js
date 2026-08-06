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

  db.query(
    `INSERT INTO orders
    (customer_name, product_name, quantity, total_price, status)
    VALUES (?,?,?,?,?)`,
    [
      customer_name,
      product_name,
      quantity,
      total_price,
      status || "Pending",
    ],
    (err, result) => {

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

  db.query(
    "SELECT * FROM orders ORDER BY id DESC",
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

};

// ================= Delete Order =================

exports.deleteOrder = (req, res) => {

  db.query(
    "DELETE FROM orders WHERE id=?",
    [req.params.id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Order Deleted Successfully",
      });

    }
  );

};