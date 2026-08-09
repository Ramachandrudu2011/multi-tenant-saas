import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./TenantHeader.css";

function TenantHeader() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="tenant-header">

            <div>
                <h1>Store Dashboard</h1>
                <p>Manage your store from one place.</p>
            </div>

            <div className="tenant-header-right">

                <div className="notification">
                    🔔
                </div>

                <div className="tenant-user">

                    <div className="tenant-user-circle">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <strong>{user?.name}</strong>
                        <span>Tenant</span>
                    </div>

                </div>

                <button
                    className="tenant-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </header>
    );
}

export default TenantHeader;