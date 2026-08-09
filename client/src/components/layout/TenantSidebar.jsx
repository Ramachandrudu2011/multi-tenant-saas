import { Link, useLocation } from "react-router-dom";
import "./TenantSidebar.css";

function TenantSidebar() {
    const location = useLocation();

    return (
        <aside className="tenant-sidebar">

            <div className="tenant-logo">
                <div className="tenant-logo-circle">S</div>

                <div>
                    <h2>SaaSFlow</h2>
                    <p>Store Panel</p>
                </div>
            </div>

            <nav className="tenant-nav">

                <Link
                    to="/tenant-dashboard"
                    className={
                        location.pathname === "/tenant-dashboard"
                            ? "tenant-nav-item active"
                            : "tenant-nav-item"
                    }
                >
                    🏠 Dashboard
                </Link>

                <Link
                    to="/products"
                    className={
                        location.pathname === "/products"
                            ? "tenant-nav-item active"
                            : "tenant-nav-item"
                    }
                >
                    📦 Products
                </Link>

                <Link
                    to="/tenant-orders"
                    className={
                        location.pathname === "/tenant-orders"
                            ? "tenant-nav-item active"
                            : "tenant-nav-item"
                    }
                >
                    🛒 Orders
                </Link>

                <Link
                    to="/tenant-users"
                    className={
                        location.pathname === "/tenant-users"
                            ? "tenant-nav-item active"
                            : "tenant-nav-item"
                    }
                >
                    👥 Customers
                </Link>

                <Link
                    to="/subscription"
                    className={
                        location.pathname === "/subscription"
                            ? "tenant-nav-item active"
                            : "tenant-nav-item"
                    }
                >
                    💳 Subscription
                </Link>

                <Link
                    to="/settings"
                    className={
                        location.pathname === "/settings"
                            ? "tenant-nav-item active"
                            : "tenant-nav-item"
                    }
                >
                    ⚙️ Settings
                </Link>

            </nav>

            <div className="tenant-sidebar-bottom">
                <strong>Multi-Tenant SaaS</strong>
                <span>Store Management</span>
            </div>

        </aside>
    );
}

export default TenantSidebar;