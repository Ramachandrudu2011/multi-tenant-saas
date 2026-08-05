import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import DashboardCard from "../../components/layout/DashboardCard";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-main">
        <Header />

        <div className="dashboard-content">

          <section className="welcome-section">
            <div>
              <span className="welcome-badge">Platform Overview</span>

              <h2>Welcome back, Admin 👋</h2>

              <p>
                Monitor tenants, users, products, orders and subscriptions
                from your SaaS dashboard.
              </p>
            </div>

            <button className="primary-button">
              + Add Tenant
            </button>
          </section>

          <section className="stats-grid">

            <DashboardCard
              title="Total Tenants"
              value="12"
              icon="🏢"
              text="Active organizations"
            />

            <DashboardCard
              title="Total Users"
              value="248"
              icon="👥"
              text="Registered users"
            />

            <DashboardCard
              title="Total Products"
              value="126"
              icon="📦"
              text="Products available"
            />

            <DashboardCard
              title="Total Orders"
              value="842"
              icon="🛒"
              text="Orders processed"
            />

          </section>

          <section className="dashboard-bottom-grid">

            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Activity</h3>
                  <p>Latest platform updates</p>
                </div>

                <button className="view-button">
                  View All
                </button>
              </div>

              <div className="activity-item">
                <div className="activity-icon">🏢</div>

                <div>
                  <strong>New tenant registered</strong>
                  <p>TechStore joined the platform.</p>
                </div>

                <span>2 min ago</span>
              </div>

              <div className="activity-item">
                <div className="activity-icon">🛒</div>

                <div>
                  <strong>New order received</strong>
                  <p>Order #ORD1024 has been created.</p>
                </div>

                <span>15 min ago</span>
              </div>

              <div className="activity-item">
                <div className="activity-icon">👤</div>

                <div>
                  <strong>New user added</strong>
                  <p>A new customer account was created.</p>
                </div>

                <span>1 hour ago</span>
              </div>
            </div>

            <div className="dashboard-panel subscription-panel">

              <div className="panel-heading">
                <div>
                  <h3>Subscriptions</h3>
                  <p>Current plan distribution</p>
                </div>
              </div>

              <div className="subscription-row">
                <span>Basic Plan</span>
                <strong>5</strong>
              </div>

              <div className="subscription-row">
                <span>Premium Plan</span>
                <strong>4</strong>
              </div>

              <div className="subscription-row">
                <span>Enterprise Plan</span>
                <strong>3</strong>
              </div>

            </div>

          </section>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;