import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="admin-header">
      <div className="header-title">
        <h1>Admin Dashboard</h1>
        <p>Manage your SaaS platform from one place.</p>
      </div>

      <div className="header-actions">
        <div className="notification-button">🔔</div>

        <div className="admin-profile">
          <div className="profile-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>

          <div className="profile-info">
            <strong>{user?.name || "Admin"}</strong>
            <span>{user?.role || "Administrator"}</span>
          </div>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;