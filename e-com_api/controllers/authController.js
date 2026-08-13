const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ================= Register =================

exports.register = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        db.query(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (err, result) => {
                if (err) {
                    console.log("SELECT ERROR:", err);
                    return res.status(500).json(err);
                }

                if (result.length > 0) {
                    return res.status(400).json({
                        success: false,
                        message: "Email already exists",
                    });
                }

                const hashedPassword = await bcrypt.hash(password, 10);

                db.query(
                    `INSERT INTO users(name,email,phone,password,role)
   VALUES(?,?,?,?,?)`,
                    [
                        name,
                        email,
                        phone,
                        hashedPassword,
                        role || "customer",
                    ],
                    (err, result) => {
                        if (err) {
                            console.log("INSERT ERROR:", err);
                            return res.status(500).json(err);
                        }

                        console.log("Inserted User ID:", result.insertId);

                        res.status(201).json({
                            success: true,
                            message: "User Registered Successfully",
                        });
                    }
                );
            }
        );
    } catch (error) {
        res.status(500).json(error);
    }
};

// ================= Login =================

exports.login = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password are required",
        });
    }

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, result) => {

            if (err) {
                console.log("LOGIN ERROR:", err);

                return res.status(500).json({
                    success: false,
                    message: "Login failed",
                });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "User not found",
                });
            }

            const user = result[0];

            // ================= Password Check =================

            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid Password",
                });
            }


            // ================= Tenant Status Check =================

            if (user.role === "tenant") {

                if (!user.tenant_id) {
                    return res.status(403).json({
                        success: false,
                        message: "Tenant account is not properly configured",
                    });
                }

                db.query(
                    "SELECT status FROM tenants WHERE id = ?",
                    [user.tenant_id],
                    (tenantErr, tenantResult) => {

                        if (tenantErr) {

                            console.log(
                                "TENANT STATUS ERROR:",
                                tenantErr
                            );

                            return res.status(500).json({
                                success: false,
                                message: "Failed to verify tenant status",
                            });
                        }

                        if (tenantResult.length === 0) {
                            return res.status(404).json({
                                success: false,
                                message: "Tenant not found",
                            });
                        }

                        const tenant = tenantResult[0];


                        // Tenant Suspended
                        if (tenant.status === "Suspended") {

                            return res.status(403).json({
                                success: false,
                                message:
                                    "Your account has been suspended by the administrator.",
                            });
                        }


                        // Tenant Active
                        createTokenAndLogin(user, res);

                    }
                );

            } else {

                // Customer / Admin
                createTokenAndLogin(user, res);

            }

        }
    );
};


// ================= Create Token =================

function createTokenAndLogin(user, res) {

    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
            tenant_id: user.tenant_id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d",
        }
    );


    res.status(200).json({

        success: true,

        message: "Login Successful",

        token,

        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            tenant_id: user.tenant_id,
        },

    });

}