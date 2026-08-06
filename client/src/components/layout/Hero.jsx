import "./Hero.css";
import { Link } from "react-router-dom";
// import dashboardImg from "../../assets/images/dashboard-preview.png";

function Hero() {
  return (
    <section className="hero">
      <div className="blur-circle blur-one"></div>
<div className="blur-circle blur-two"></div>

      <div className="hero-left">

        <span className="hero-badge">
          🚀 Modern Multi-Tenant SaaS Platform
        </span>

        <h1>
          Build Your
          <span> E-Commerce SaaS </span>
          Faster Than Ever
        </h1>

        <p>
          Manage multiple stores, products, customers and orders
          from one powerful dashboard with a modern SaaS experience.
        </p>

        <div className="hero-buttons">

  <Link to="/login" className="primary-btn">
    Login
  </Link>

  <Link to="/register" className="secondary-btn">
    Register
  </Link>

</div>

      </div>

      <div className="hero-right">

        <div className="dashboard-box">
          

          <h3>Business Overview</h3>

          <div className="stat-card">
            <span>Total Revenue</span>
            <h2>$24,500</h2>
          </div>

          <div className="stat-card">
            <span>Total Orders</span>
            <h2>1,245</h2>
          </div>

          <div className="stat-card">
            <span>Customers</span>
            <h2>845</h2>
          </div>

          <div className="stat-card">
            <span>Products</span>
            <h2>125</h2>
          </div>

        </div>

        {/* <img
            src={dashboardImg}
            alt="Dashboard Preview"
            className="dashboard-image"
          /> */}

      </div>

    </section>
    
  );
}

export default Hero;