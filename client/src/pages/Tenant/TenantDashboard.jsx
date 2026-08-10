import TenantSidebar from "../../components/layout/TenantSidebar";
import TenantHeader from "../../components/layout/TenantHeader";
import "./TenantDashboard.css";
import { useEffect, useState } from "react";
import { getTenantDashboardStats } from "../../services/dashboard";

function TenantDashboard() {
    const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    customers: 0,
    revenue: 0,
});


const fetchTenantStats = async () => {

    try {

        const res = await getTenantDashboardStats();

        setStats(res.data);

    } catch (err) {

        console.log("Tenant Dashboard Error:", err);

    }

};


useEffect(() => {

    fetchTenantStats();

}, []);
    return (
        <div className="tenant-layout">

            <TenantSidebar />

            <main className="tenant-main">

                <TenantHeader />

                <div className="tenant-content">

                    <div className="tenant-welcome">
                        <span className="dashboard-badge">
                            Store Dashboard
                        </span>

                        <h1>Welcome to Your Store 👋</h1>

                        <p>
                            Manage your products, orders, customers and
                            store from one place.
                        </p>
                    </div>

                    <div className="tenant-stats">

                        <div className="tenant-stat-card">
                            <h3>Products</h3>
                            <strong>{stats.products}</strong>
                            <p>Your store products</p>
                        </div>

                        <div className="tenant-stat-card">
                            <h3>Orders</h3>
                            <strong>{stats.orders}</strong>
                            <p>Total orders</p>
                        </div>

                        <div className="tenant-stat-card">
                            <h3>Customers</h3>
                            <strong>{stats.customers}</strong>
                            <p>Your customers</p>
                        </div>

                        <div className="tenant-stat-card">
                            <h3>Revenue</h3>
                           <strong>₹ {stats.revenue}</strong>
                            <p>Total revenue</p>
                        </div>

                    </div>

                    <div className="tenant-info-card">

                        <h2>Store Management</h2>

                        <p>
                            From here you can manage your store products,
                            orders and customers.
                        </p>

                        <div className="tenant-module-grid">

                            <div className="tenant-module">
                                <span>📦</span>
                                <h3>Products</h3>
                                <p>
                                    Add, edit and manage your products.
                                </p>
                            </div>

                            <div className="tenant-module">
                                <span>🛒</span>
                                <h3>Orders</h3>
                                <p>
                                    Manage and track customer orders.
                                </p>
                            </div>

                            <div className="tenant-module">
                                <span>👥</span>
                                <h3>Customers</h3>
                                <p>
                                    Manage customers of your store.
                                </p>
                            </div>

                            <div className="tenant-module">
                                <span>💳</span>
                                <h3>Subscription</h3>
                                <p>
                                    View your current subscription plan.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default TenantDashboard;