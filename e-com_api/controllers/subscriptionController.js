const db = require("../config/db");

// ================= Add Subscription =================

exports.addSubscription = (req, res) => {

  const {
    plan_name,
    price,
    duration,
    max_products,
    max_users,
    status,
  } = req.body;

  db.query(
    `INSERT INTO subscriptions
    (plan_name, price, duration, max_products, max_users, status)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      plan_name,
      price,
      duration,
      max_products,
      max_users,
      status || "Active",
    ],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Subscription Added Successfully",
      });

    }
  );
};


// ================= Get Subscriptions =================

exports.getSubscriptions = (req, res) => {

  db.query(
    "SELECT * FROM subscriptions ORDER BY id DESC",
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json(result);

    }
  );

};


// ================= Update Subscription =================

exports.updateSubscription = (req, res) => {

  const { id } = req.params;

  const {
    plan_name,
    price,
    duration,
    max_products,
    max_users,
    status,
  } = req.body;

  db.query(
    `UPDATE subscriptions
     SET
     plan_name=?,
     price=?,
     duration=?,
     max_products=?,
     max_users=?,
     status=?
     WHERE id=?`,
    [
      plan_name,
      price,
      duration,
      max_products,
      max_users,
      status,
      id,
    ],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Subscription Updated Successfully",
      });

    }
  );

};


// ================= Delete Subscription =================

exports.deleteSubscription = (req, res) => {

  const { id } = req.params;

  db.query(
    "DELETE FROM subscriptions WHERE id=?",
    [id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Subscription Deleted Successfully",
      });

    }
  );

};