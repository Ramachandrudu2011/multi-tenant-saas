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


        // ================= Tenant ID =================

        let tenant_id = null;

        if (req.user.role === "tenant") {

            tenant_id = req.user.tenant_id;

            if (!tenant_id) {

                return res.status(400).json({
                    success: false,
                    message: "Tenant ID not found",
                });

            }

        }


        const hashedPassword = await bcrypt.hash(password, 10);


        // ================= Prevent Tenant Creating Admin/Tenant =================

        let userRole = role || "customer";

        if (req.user.role === "tenant") {
            userRole = "customer";
        }


        db.query(
            `INSERT INTO users
            (name, email, phone, password, role, tenant_id, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                name,
                email,
                phone,
                hashedPassword,
                userRole,
                tenant_id,
                status ?? 1,
            ],
            (err) => {

                if (err) {

                    return res.status(500).json(err);

                }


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


    // ================= ADMIN =================

    if (req.user.role === "admin") {

        db.query(
            `SELECT
                id,
                name,
                email,
                phone,
                role,
                tenant_id,
                status,
                created_at
             FROM users
             ORDER BY id DESC`,
            (err, result) => {

                if (err) {

                    return res.status(500).json(err);

                }

                res.json(result);

            }
        );

        return;

    }


    // ================= TENANT =================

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
            name,
            email,
            phone,
            role,
            tenant_id,
            status,
            created_at
         FROM users
         WHERE tenant_id = ?
         AND role = 'customer'
         ORDER BY id DESC`,
        [tenant_id],
        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }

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


        // ================= ADMIN =================

        if (req.user.role === "admin") {

            const hashedPassword = await bcrypt.hash(
                password,
                10
            );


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

                    if (err) {

                        return res.status(500).json(err);

                    }


                    res.json({
                        success: true,
                        message: "User Updated Successfully",
                    });

                }
            );

            return;

        }


        // ================= TENANT =================

        const tenant_id = req.user.tenant_id;


        if (!tenant_id) {

            return res.status(400).json({
                success: false,
                message: "Tenant ID not found",
            });

        }


        const hashedPassword = await bcrypt.hash(
            password,
            10
        );


        db.query(
            `UPDATE users
             SET
                name=?,
                email=?,
                phone=?,
                password=?,
                status=?
             WHERE id=?
             AND tenant_id=?
             AND role='customer'`,
            [
                name,
                email,
                phone,
                hashedPassword,
                status,
                id,
                tenant_id,
            ],
            (err, result) => {

                if (err) {

                    return res.status(500).json(err);

                }


                if (result.affectedRows === 0) {

                    return res.status(404).json({
                        success: false,
                        message: "Customer not found or access denied",
                    });

                }


                res.json({
                    success: true,
                    message: "Customer Updated Successfully",
                });

            }
        );

    } catch (err) {

        res.status(500).json(err);

    }

};


// ================= Delete User =================

exports.deleteUser = (req, res) => {


    // ================= ADMIN =================

    if (req.user.role === "admin") {

        db.query(
            "DELETE FROM users WHERE id=?",
            [req.params.id],
            (err) => {

                if (err) {

                    return res.status(500).json(err);

                }


                res.json({
                    success: true,
                    message: "User Deleted Successfully",
                });

            }
        );

        return;

    }


    // ================= TENANT =================

    const tenant_id = req.user.tenant_id;


    if (!tenant_id) {

        return res.status(400).json({
            success: false,
            message: "Tenant ID not found",
        });

    }


    db.query(
        `DELETE FROM users
         WHERE id=?
         AND tenant_id=?
         AND role='customer'`,
        [
            req.params.id,
            tenant_id,
        ],
        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }


            if (result.affectedRows === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Customer not found or access denied",
                });

            }


            res.json({
                success: true,
                message: "Customer Deleted Successfully",
            });

        }
    );

};