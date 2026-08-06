const db = require("../config/db");
const bcrypt = require("bcrypt");

// ================= Add User =================

exports.addUser = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      role,
      status,
    } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      `INSERT INTO users
      (name,email,phone,password,role,status)
      VALUES (?,?,?,?,?,?)`,
      [
        name,
        email,
        phone,
        hashedPassword,
        role || "customer",
        status ?? 1,
      ],
      (err) => {

        if (err) return res.status(500).json(err);

        res.json({
          success: true,
          message: "User Added Successfully",
        });

      }
    );

  } catch (err) {

    res.status(500).json(err);

  }
};

// ================= Get Users =================

exports.getUsers = (req, res) => {

  db.query(
    `SELECT
      id,
      name,
      email,
      phone,
      role,
      status,
      created_at
     FROM users
     ORDER BY id DESC`,
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json(result);

    }
  );

};

// ================= Update User =================

exports.updateUser = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      name,
      email,
      phone,
      password,
      role,
      status,
    } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      `UPDATE users
      SET
      name=?,
      email=?,
      phone=?,
      password=?,
      role=?,
      status=?
      WHERE id=?`,
      [
        name,
        email,
        phone,
        hashedPassword,
        role,
        status,
        id,
      ],
      (err) => {

        if (err) return res.status(500).json(err);

        res.json({
          success: true,
          message: "User Updated Successfully",
        });

      }
    );

  } catch (err) {

    res.status(500).json(err);

  }

};

// ================= Delete User =================

exports.deleteUser = (req, res) => {

  db.query(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "User Deleted Successfully",
      });

    }
  );

};