import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}

      <Link to="/" className="navbar-logo">
        SaaS<span>Hub</span>
      </Link>


      {/* Navigation */}

      <div className="navbar-links">

        <a href="#home">
          Home
        </a>

        <a href="#features">
          Features
        </a>

        <a href="#pricing">
          Pricing
        </a>

        <a href="#contact">
          Contact
        </a>

      </div>


      {/* Get Started */}

      <Link
        to="/register"
        className="get-started-btn"
      >
        Get Started
      </Link>

    </nav>
  );
}

export default Navbar;