import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">

      {/* Background Effects */}

      <div className="blur-circle blur-one"></div>

      <div className="blur-circle blur-two"></div>


      {/* =====================================
          LEFT SIDE
      ====================================== */}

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
          Manage multiple stores, products, customers and
          orders from one powerful dashboard with a modern
          SaaS experience.
        </p>


        {/* Buttons */}

        <div className="hero-buttons">

          <Link
            to="/register"
            className="primary-btn"
          >
            Get Started
            <span>→</span>
          </Link>


          <a
            href="#features"
            className="secondary-btn"
          >
            Explore Features
          </a>

        </div>

      </div>


      {/* =====================================
          RIGHT SIDE
      ====================================== */}

      <div className="hero-right">

        <div className="dashboard-box">

          <div className="dashboard-heading">

            <div>
              <span>
                SaaSHub Analytics
              </span>

              <h3>
                Business Overview
              </h3>
            </div>

            <div className="dashboard-status">
              <span></span>
              Live
            </div>

          </div>


          {/* Revenue */}

          <div className="stat-card">

            <div className="stat-info">

              <span>
                Total Revenue
              </span>

              <small>
                ↗ 12.5% this month
              </small>

            </div>

            <h2>
              $24,500
            </h2>

          </div>


          {/* Orders */}

          <div className="stat-card">

            <div className="stat-info">

              <span>
                Total Orders
              </span>

              <small>
                ↗ 8.2% this month
              </small>

            </div>

            <h2>
              1,245
            </h2>

          </div>


          {/* Customers */}

          <div className="stat-card">

            <div className="stat-info">

              <span>
                Customers
              </span>

              <small>
                ↗ 15.4% this month
              </small>

            </div>

            <h2>
              845
            </h2>

          </div>


          {/* Products */}

          <div className="stat-card">

            <div className="stat-info">

              <span>
                Products
              </span>

              <small>
                Active products
              </small>

            </div>

            <h2>
              125
            </h2>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;