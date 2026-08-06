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