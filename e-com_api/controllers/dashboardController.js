const db = require("../config/db");

exports.getStats = (req, res) => {

    const stats = {};

    db.query("SELECT COUNT(*) AS total FROM tenants", (err, tenantResult) => {

        if (err) return res.status(500).json(err);

        stats.tenants = tenantResult[0].total;

        db.query("SELECT COUNT(*) AS total FROM users", (err, userResult) => {

            if (err) return res.status(500).json(err);

            stats.users = userResult[0].total;

            db.query("SELECT COUNT(*) AS total FROM products", (err, productResult) => {

                if (err) return res.status(500).json(err);

                stats.products = productResult[0].total;

                db.query("SELECT COUNT(*) AS total FROM orders", (err, orderResult) => {

                    if (err) return res.status(500).json(err);

                    stats.orders = orderResult[0].total;

                    db.query(
                        "SELECT IFNULL(SUM(total_price),0) AS revenue FROM orders",
                        (err, revenueResult) => {

                            if (err) return res.status(500).json(err);

                            stats.revenue = revenueResult[0].revenue;

                            res.json(stats);

                        }
                    );

                });

            });

        });

    });

};

// ================= Tenant Dashboard Stats =================

exports.getTenantStats = (req, res) => {

    const tenant_id = req.user.tenant_id;

    // Tenant ID required
    if (!tenant_id) {
        return res.status(400).json({
            success: false,
            message: "Tenant ID not found",
        });
    }

    const stats = {};

    // ================= Products =================

    db.query(
        "SELECT COUNT(*) AS total FROM products WHERE tenant_id=?",
        [tenant_id],
        (err, productResult) => {

            if (err) {
                return res.status(500).json(err);
            }

            stats.products = productResult[0].total;


            // ================= Orders =================

            db.query(
                "SELECT COUNT(*) AS total FROM orders WHERE tenant_id=?",
                [tenant_id],
                (err, orderResult) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    stats.orders = orderResult[0].total;


                    // ================= Customers =================

                    db.query(
                        `SELECT COUNT(*) AS total
                         FROM users
                         WHERE tenant_id=?
                         AND role='customer'`,
                        [tenant_id],
                        (err, customerResult) => {

                            if (err) {
                                return res.status(500).json(err);
                            }

                            stats.customers = customerResult[0].total;


                            // ================= Revenue =================

                            db.query(
                                `SELECT IFNULL(SUM(total_price),0) AS revenue
                                 FROM orders
                                 WHERE tenant_id=?`,
                                [tenant_id],
                                (err, revenueResult) => {

                                    if (err) {
                                        return res.status(500).json(err);
                                    }

                                    stats.revenue =
                                        revenueResult[0].revenue;


                                    // ================= Response =================

                                    res.json({
                                        success: true,
                                        ...stats,
                                    });

                                }
                            );

                        }
                    );

                }
            );

        }
    );

};