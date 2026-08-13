import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import DashboardCard from "../../components/layout/DashboardCard";
import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/dashboard";
import "./Dashboard.css";


function Dashboard() {

  const [stats, setStats] = useState({
    tenants: 0,
    activeTenants: 0,
    suspendedTenants: 0,
    users: 0,
    customers: 0,
    products: 0,
    orders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    revenue: 0,
    plans: [],
    recentTenants: [],
    recentOrders: [],
    recentUsers: [],
});


  const fetchStats = async () => {

    try {

      const res = await getDashboardStats();

      console.log("ADMIN DASHBOARD STATS:", res.data);

      setStats(res.data);

    } catch (err) {

      console.log("DASHBOARD STATS ERROR:", err);

    }

  };


  useEffect(() => {

    fetchStats();

  }, []);


  return (

    <div className="admin-layout">

      <Sidebar />


      <main className="admin-main">

        <Header />


        <div className="dashboard-content">


          {/* ================= Welcome ================= */}

          <section className="welcome-section">

            <div>

              <span className="welcome-badge">
                Platform Overview
              </span>

              <h2>
                Welcome back, Admin 👋
              </h2>

              <p>
                Monitor your SaaS platform,
                tenants, customers, products
                and orders from one dashboard.
              </p>

            </div>


          </section>



          {/* ================= Main Stats ================= */}

          <section className="stats-grid">


            <DashboardCard
              title="Total Tenants"
              value={stats.tenants}
              icon="🏢"
              text="Organizations"
            />


            <DashboardCard
              title="Active Tenants"
              value={stats.activeTenants}
              icon="✅"
              text="Currently active"
            />


            <DashboardCard
              title="Customers"
              value={stats.customers}
              icon="👥"
              text="Registered customers"
            />


            <DashboardCard
              title="Products"
              value={stats.products}
              icon="📦"
              text="Available products"
            />


            <DashboardCard
              title="Total Orders"
              value={stats.orders}
              icon="🛒"
              text="All orders"
            />


            <DashboardCard
              title="Pending Orders"
              value={stats.pendingOrders}
              icon="⏳"
              text="Waiting for processing"
            />


            <DashboardCard
              title="Delivered Orders"
              value={stats.deliveredOrders}
              icon="🚚"
              text="Successfully delivered"
            />


            <DashboardCard
              title="Revenue"
              value={`₹ ${Number(
                stats.revenue
              ).toLocaleString("en-IN")}`}
              icon="💰"
              text="Non-cancelled orders"
            />


          </section>



          {/* ================= Bottom Panels ================= */}

          <section className="dashboard-bottom-grid">

            {/* ================= Recent Orders ================= */}

            <div className="dashboard-panel">

              <div className="panel-heading">

                <div>
                  <h3>Recent Orders</h3>
                  <p>Latest orders from the platform</p>
                </div>

              </div>


              {stats.recentOrders?.length === 0 ? (

                <p>No recent orders.</p>

              ) : (

                stats.recentOrders?.map((order) => (

                  <div
                    className="activity-item"
                    key={order.id}
                  >

                    <div className="activity-icon">
                      🛒
                    </div>


                    <div>

                      <strong>
                        #{order.id} - {order.product_name}
                      </strong>

                      <p>
                        {order.customer_name} • Qty: {order.quantity}
                      </p>

                    </div>


                    <span>
                      ₹ {Number(
                        order.total_price
                      ).toLocaleString("en-IN")}
                    </span>

                  </div>

                ))

              )}

            </div>



            {/* ================= Recent Tenants ================= */}

            <div className="dashboard-panel">

              <div className="panel-heading">

                <div>
                  <h3>Recent Tenants</h3>
                  <p>Latest registered businesses</p>
                </div>

              </div>


              {stats.recentTenants?.length === 0 ? (

                <p>No recent tenants.</p>

              ) : (

                stats.recentTenants?.map((tenant) => (

                  <div
                    className="activity-item"
                    key={tenant.id}
                  >

                    <div className="activity-icon">
                      🏢
                    </div>


                    <div>

                      <strong>
                        {tenant.company_name}
                      </strong>

                      <p>
                        Owner: {tenant.owner_name}
                      </p>

                    </div>


                    <span>
                      {tenant.status}
                    </span>

                  </div>

                ))

              )}

            </div>



            {/* ================= Plan Distribution ================= */}

            <div className="dashboard-panel subscription-panel">

              <div className="panel-heading">

                <div>
                  <h3>Subscription Plans</h3>
                  <p>Current plan distribution</p>
                </div>
              </div>


              {stats.plans?.length === 0 ? (

                <p>No subscription data.</p>

              ) : (

                stats.plans?.map((plan) => (

                  <div
                    className="subscription-row"
                    key={plan.plan}
                  >

                    <span>
                      {plan.plan || "No Plan"}
                    </span>

                    <strong>
                      {plan.total}
                    </strong>

                  </div>

                ))

              )}

            </div>



            {/* ================= Recent Users ================= */}

            <div className="dashboard-panel">

              <div className="panel-heading">

                <div>
                  <h3>Recent Users</h3>
                  <p>Latest registered accounts</p>
                </div>
              </div>


              {stats.recentUsers?.length === 0 ? (

                <p>No recent users.</p>

              ) : (

                stats.recentUsers?.map((user) => (

                  <div
                    className="activity-item"
                    key={user.id}
                  >

                    <div className="activity-icon">
                      👤
                    </div>


                    <div>

                      <strong>
                        {user.name}
                      </strong>

                      <p>
                        {user.email}
                      </p>

                    </div>


                    <span>
                      {user.role}
                    </span>

                  </div>

                ))

              )}

            </div>


          </section>


        </div>

      </main>

    </div>

  );

}


export default Dashboard;