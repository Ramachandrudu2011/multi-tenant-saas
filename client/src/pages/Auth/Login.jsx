import { useState } from "react";
import { loginUser } from "../../services/auth";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await loginUser(form);

      login(res.data.user, res.data.token);

      alert("Login Successful");

      if (res.data.user.role === "admin") {
        navigate("/dashboard");
      } else if (res.data.user.role === "tenant") {
        navigate("/tenant-dashboard");
      } else if (res.data.user.role === "customer") {
        navigate("/store");
      }
      else {
        navigate("/");
      }

    } catch (err) {
      alert(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="login-page">

      <div className="back-home">
        <Link to="/">
          ← Back to Home
        </Link>
      </div>


      <div className="login-left">

        <div className="logo-box">
          <div className="logo-circle">S</div>

          <div>
            <h1>SaaSFlow</h1>
            <p>Multi-Tenant Platform</p>
          </div>
        </div>

        <h2>
          Manage Everything From One Dashboard
        </h2>

        <p className="left-desc">
          Secure Multi-Tenant SaaS platform for managing
          tenants, users, products, subscriptions and orders.
        </p>

        <div className="feature-list">

          <div className="feature-card">
            <span>🏢</span>
            Tenant Management
          </div>

          <div className="feature-card">
            <span>👥</span>
            User Management
          </div>

          <div className="feature-card">
            <span>📦</span>
            Product Management
          </div>

          <div className="feature-card">
            <span>🛒</span>
            Order Tracking
          </div>

          <div className="feature-card">
            <span>💳</span>
            Subscription Plans
          </div>

          <div className="feature-card">
            <span>🔒</span>
            Secure Authentication
          </div>

        </div>

      </div>

      <div className="login-right">

        <div className="login-card">

          <h2>Welcome Back 👋</h2>

          <p>
            Login to continue managing your SaaS platform.
          </p>

          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
            />

          </div>

          <div className="login-options">

            <label>

              <input type="checkbox" />

              Remember Me

            </label>

            <span>Forgot Password?</span>

          </div>

          <button
            className="login-btn"
            onClick={handleSubmit}
          >
            Login
          </button>

          <div className="login-footer">
            © 2026 SaaSFlow | Enterprise SaaS Management
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;