import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./CustomerNavbar.css";

function CustomerNavbar() {

    const navigate = useNavigate();
    const { cartCount } = useCart();
    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (

        <header className="customer-navbar">

            <div className="customer-brand">
                <Link to="/store">
                    🛍️ <span>MyStore</span>
                </Link>
            </div>


            <nav className="customer-nav-links">

                <Link to="/store">
                    🏠 Store
                </Link>

                <Link to="/my-orders">
                    📦 My Orders
                </Link>

                <Link to="/cart" className="cart-link">
                    🛒 Cart
                    <span className="cart-count">
                        {cartCount}
                    </span>
                </Link>
                <Link to="/my-orders">
     My Orders
</Link>

            </nav>


            <div className="customer-profile">

                <span className="customer-name">
                    👤 {user?.name || "Customer"}
                </span>

                <button
                    onClick={handleLogout}
                    className="customer-logout"
                >
                    Logout
                </button>

            </div>

        </header>

    );
}

export default CustomerNavbar;