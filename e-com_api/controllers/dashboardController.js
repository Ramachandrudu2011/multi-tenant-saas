const db = require("../config/db");

// ================= Admin Dashboard Stats =================

// ================= Admin Dashboard Stats =================

exports.getStats = (req, res) => {

    const stats = {};

    // ================= Tenants =================

    db.query(
        "SELECT COUNT(*) AS total FROM tenants",
        (err, result) => {

            if (err) return res.status(500).json(err);

            stats.tenants = result[0].total;


            // ================= Active Tenants =================

            db.query(
                "SELECT COUNT(*) AS total FROM tenants WHERE status='Active'",
                (err, result) => {

                    if (err) return res.status(500).json(err);

                    stats.activeTenants = result[0].total;


                    // ================= Suspended Tenants =================

                    db.query(
                        "SELECT COUNT(*) AS total FROM tenants WHERE status='Suspended'",
                        (err, result) => {

                            if (err) return res.status(500).json(err);

                            stats.suspendedTenants = result[0].total;


                            // ================= Users =================

                            db.query(
                                "SELECT COUNT(*) AS total FROM users",
                                (err, result) => {

                                    if (err) return res.status(500).json(err);

                                    stats.users = result[0].total;


                                    // ================= Customers =================

                                    db.query(
                                        `SELECT COUNT(*) AS total
                                         FROM users
                                         WHERE role='customer'`,
                                        (err, result) => {

                                            if (err) return res.status(500).json(err);

                                            stats.customers = result[0].total;


                                            // ================= Products =================

                                            db.query(
                                                "SELECT COUNT(*) AS total FROM products",
                                                (err, result) => {

                                                    if (err) return res.status(500).json(err);

                                                    stats.products = result[0].total;


                                                    // ================= Orders =================

                                                    db.query(
                                                        "SELECT COUNT(*) AS total FROM orders",
                                                        (err, result) => {

                                                            if (err) return res.status(500).json(err);

                                                            stats.orders = result[0].total;


                                                            // ================= Pending Orders =================

                                                            db.query(
                                                                `SELECT COUNT(*) AS total
                                                                 FROM orders
                                                                 WHERE status='Pending'`,
                                                                (err, result) => {

                                                                    if (err) return res.status(500).json(err);

                                                                    stats.pendingOrders =
                                                                        result[0].total;


                                                                    // ================= Delivered Orders =================

                                                                    db.query(
                                                                        `SELECT COUNT(*) AS total
                                                                         FROM orders
                                                                         WHERE status='Delivered'`,
                                                                        (err, result) => {

                                                                            if (err) return res.status(500).json(err);

                                                                            stats.deliveredOrders =
                                                                                result[0].total;


                                                                            // ================= Revenue =================

                                                                            db.query(
                                                                                `SELECT IFNULL(SUM(total_price), 0) AS revenue
                                                                                 FROM orders
                                                                                 WHERE status != 'Cancelled'`,
                                                                                (err, result) => {

                                                                                    if (err) return res.status(500).json(err);

                                                                                    stats.revenue =
                                                                                        result[0].revenue;


                                                                                    // ================= Plan Distribution =================

                                                                                    db.query(
                                                                                        `SELECT
                                                                                            plan,
                                                                                            COUNT(*) AS total
                                                                                         FROM tenants
                                                                                         GROUP BY plan`,
                                                                                        (err, result) => {

                                                                                            if (err) return res.status(500).json(err);

                                                                                            stats.plans = result;


                                                                                            // ================= Recent Tenants =================

                                                                                            db.query(
                                                                                                `SELECT
                                                                                                    id,
                                                                                                    company_name,
                                                                                                    owner_name,
                                                                                                    plan,
                                                                                                    status,
                                                                                                    created_at
                                                                                                 FROM tenants
                                                                                                 ORDER BY created_at DESC
                                                                                                 LIMIT 5`,
                                                                                                (err, result) => {

                                                                                                    if (err) return res.status(500).json(err);

                                                                                                    stats.recentTenants = result;


                                                                                                    // ================= Recent Orders =================

                                                                                                    db.query(
                                                                                                        `SELECT
                                                                                                            id,
                                                                                                            customer_name,
                                                                                                            product_name,
                                                                                                            quantity,
                                                                                                            total_price,
                                                                                                            status,
                                                                                                            created_at
                                                                                                         FROM orders
                                                                                                         ORDER BY created_at DESC
                                                                                                         LIMIT 5`,
                                                                                                        (err, result) => {

                                                                                                            if (err) return res.status(500).json(err);

                                                                                                            stats.recentOrders = result;


                                                                                                            // ================= Recent Users =================

                                                                                                            db.query(
                                                                                                                `SELECT
                                                                                                                    id,
                                                                                                                    name,
                                                                                                                    email,
                                                                                                                    role,
                                                                                                                    created_at
                                                                                                                 FROM users
                                                                                                                 ORDER BY created_at DESC
                                                                                                                 LIMIT 5`,
                                                                                                                (err, result) => {

                                                                                                                    if (err) return res.status(500).json(err);

                                                                                                                    stats.recentUsers = result;


                                                                                                                    // ================= Final Response =================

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

                                                                                }
                                                                            );

                                                                        }
                                                                    );

                                                                }
                                                            );

                                                        }
                                                    );

                                                }
                                            );

                                        }
                                    );

                                }
                            );

                        }
                    );

                }
            );

        }
    );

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