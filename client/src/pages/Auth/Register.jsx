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
    role: "customer",
    tenant_id: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (role) => {
    setFormData({
      ...formData,
      role,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.role ||
      !formData.tenant_id
    ) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      console.log("REGISTER DATA:", formData);

      await registerUser(formData);

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      console.log("REGISTER ERROR:", error);

      alert(
        error?.response?.data?.message ||
        "Registration Failed"
      );

    }
  };

  return (
    <div className="register-page">

      {/* Back Home */}

      <div className="back-home">
        <Link to="/">
          ← Back to Home
        </Link>
      </div>


      {/* LEFT SIDE */}

      <div className="register-left">

        <div className="register-brand">

          <div className="brand-icon">
            S
          </div>

          <div>
            <h1>SaaSFlow</h1>
            <span>
              Multi-Tenant Management System
            </span>
          </div>

        </div>


        <div className="register-hero">

          <span className="hero-badge">
            🚀 Simple. Powerful. Scalable.
          </span>

          <h2>
            Build and manage your
            <span> digital business.</span>
          </h2>

          <p>
            Create your account and get access to a
            powerful multi-tenant platform for managing
            stores, products, customers and orders.
          </p>

        </div>


        <div className="feature-list">

          <div className="feature-item">
            <span>🏢</span>
            <div>
              <strong>Multi-Tenant</strong>
              <small>Manage multiple stores</small>
            </div>
          </div>

          <div className="feature-item">
            <span>📦</span>
            <div>
              <strong>Product Management</strong>
              <small>Manage your store products</small>
            </div>
          </div>

          <div className="feature-item">
            <span>🛒</span>
            <div>
              <strong>Order Management</strong>
              <small>Track orders easily</small>
            </div>
          </div>

          <div className="feature-item">
            <span>🔒</span>
            <div>
              <strong>Secure Access</strong>
              <small>Protected authentication</small>
            </div>
          </div>

        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="register-right">

        <div className="register-card">

          <div className="form-heading">

            <span className="form-badge">
              Create Account
            </span>

            <h2>
              Welcome to SaaSFlow 👋
            </h2>

            <p>
              Create your account to get started.
            </p>

          </div>


          <form onSubmit={handleSubmit}>

            {/* NAME + PHONE */}

            <div className="form-row">

              <div className="input-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="input-group">

                <label>
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* EMAIL */}

            <div className="input-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>


            {/* ROLE */}

            <div className="role-section">

              <label>
                Register As
              </label>

              <div className="role-options">

                <button
                  type="button"
                  className={`role-card ${
                    formData.role === "customer"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    handleRoleChange("customer")
                  }
                >

                  <span className="role-icon">
                    👤
                  </span>

                  <span className="role-content">

                    <strong>
                      Customer
                    </strong>

                    <small>
                      Shop and place orders
                    </small>

                  </span>

                  <span className="role-check">
                    {formData.role === "customer"
                      ? "✓"
                      : ""}
                  </span>

                </button>


                <button
                  type="button"
                  className={`role-card ${
                    formData.role === "tenant"
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    handleRoleChange("tenant")
                  }
                >

                  <span className="role-icon">
                    🏢
                  </span>

                  <span className="role-content">

                    <strong>
                      Tenant
                    </strong>

                    <small>
                      Manage your store
                    </small>

                  </span>

                  <span className="role-check">
                    {formData.role === "tenant"
                      ? "✓"
                      : ""}
                  </span>

                </button>

              </div>

            </div>


            {/* STORE */}

            <div className="input-group">

              <label>
                Select Store
              </label>

              <select
                name="tenant_id"
                value={formData.tenant_id}
                onChange={handleChange}
                required
              >

                <option value="">
                  Choose a store
                </option>

                <option value="4">
                  TechStore
                </option>

              </select>

            </div>


            {/* PASSWORD + CONFIRM PASSWORD */}

            <div className="form-row">

              <div className="input-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="input-group">

                <label>
                  Confirm Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="register-btn"
            >
              Create Account
              <span>→</span>
            </button>

          </form>


          <div className="register-footer">

            <span>
              Already have an account?
            </span>

            <Link to="/login">
              Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;