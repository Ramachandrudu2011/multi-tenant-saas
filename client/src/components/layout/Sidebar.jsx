import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

    const location = useLocation();

    return (

        <aside className="sidebar">

            <div className="sidebar-logo">
                SaaS Admin
            </div>

            <nav>

                <Link
                    to="/dashboard"
                    className={
                        location.pathname === "/dashboard"
                            ? "active"
                            : ""
                    }
                >
                    📊 Dashboard
                </Link>


                <Link
                    to="/tenants"
                    className={
                        location.pathname === "/tenants"
                            ? "active"
                            : ""
                    }
                >
                    🏢 Tenants
                </Link>


                <Link
                    to="/subscription"
                    className={
                        location.pathname === "/subscription"
                            ? "active"
                            : ""
                    }
                >
                    💳 Subscription
                </Link>

            </nav>

        </aside>

    );
}

export default Sidebar;