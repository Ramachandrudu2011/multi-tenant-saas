import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/auth";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      console.log(formData);

      // Backend Ready
      await registerUser(formData);

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {
      console.log(error);
      alert("Registration Failed");
    }
  };

  return (
  <div className="register-page">

    <div className="back-home">
      <Link to="/">← Back to Home</Link>
    </div>

    <div className="register-left">

      <div className="logo-box">

        <div className="logo-circle">S</div>

        <div>
          <h1>SaaSFlow</h1>
          <p>Multi-Tenant Management System</p>
        </div>

      </div>

      <h2>Start Managing Your Business Today 🚀</h2>

      <p className="left-desc">
        Create your account to manage tenants, users, products,
        orders and subscriptions from one powerful dashboard.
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

    <div className="register-right">

      <div className="register-card">

        <h2>Create Account</h2>

        <p>Create your admin account to continue.</p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter Full Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Phone Number</label>

            <input
              type="text"
              name="phone"
              placeholder="Enter Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="register-btn">
            Create Account
          </button>

        </form>

        <div className="register-footer">

          <p>
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>

        </div>

      </div>

    </div>

  </div>
);
}

export default Register;