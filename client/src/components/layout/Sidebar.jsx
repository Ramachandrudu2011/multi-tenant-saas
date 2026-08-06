import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="admin-sidebar">
            <div className="sidebar-brand">
                <div className="brand-icon">S</div>

                <div>
                    <h2>SaaSFlow</h2>
                    <span>Admin Panel</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>🏠</span>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/tenants"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>🏢</span>
                    Tenants
                </NavLink>

                <NavLink
                    to="/users"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>👥</span>
                    Users
                </NavLink>

                <NavLink
                    to="/products"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>📦</span>
                    Products
                </NavLink>

                <NavLink
                    to="/orders"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>🛒</span>
                    Orders
                </NavLink>

                <NavLink
                    to="/subscription"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>💳</span>
                    Subscription
                </NavLink>

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>⚙️</span>
                    Settings
                </NavLink>
                <NavLink
                    to="/products"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }
                >
                    <span>📦</span>
                    Products
                </NavLink>
            </nav>

            <div className="sidebar-bottom">
                <p>Multi-Tenant SaaS</p>
                <span>Management System</span>
            </div>
        </aside>
    );
}

export default Sidebar;