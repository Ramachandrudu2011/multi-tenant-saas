import { useEffect, useState } from "react";
import {
  addSubscription,
  getSubscriptions,
  updateSubscription,
  deleteSubscription,
} from "../../services/subscription";

import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import "./Dashboard.css";

function Subscription() {

  const [subscriptions, setSubscriptions] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    plan_name: "",
    price: "",
    duration: "30 Days",
    max_products: "",
    max_users: "",
    status: "Active",
  });

  // ================= Handle Change =================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= Fetch Subscriptions =================

  const fetchSubscriptions = async () => {
    try {
      const res = await getSubscriptions();
      setSubscriptions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  // ================= Add / Update =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if (editId) {

        await updateSubscription(editId, formData);

        alert("Subscription Updated Successfully");

        setEditId(null);

      } else {

        await addSubscription(formData);

        alert("Subscription Added Successfully");
      }

      setFormData({
        plan_name: "",
        price: "",
        duration: "30 Days",
        max_products: "",
        max_users: "",
        status: "Active",
      });

      fetchSubscriptions();

    } catch (err) {

      console.log(err);
      alert("Something went wrong");

    }
  };

  // ================= Delete =================

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this subscription?"
    );

    if (!confirmDelete) return;

    try {

      await deleteSubscription(id);

      alert("Subscription Deleted Successfully");

      fetchSubscriptions();

    } catch (err) {

      console.log(err);
      alert("Delete Failed");

    }
  };

  // ================= Edit =================

  const handleEdit = (subscription) => {

    setEditId(subscription.id);

    setFormData({
      plan_name: subscription.plan_name,
      price: subscription.price,
      duration: subscription.duration,
      max_products: subscription.max_products,
      max_users: subscription.max_users,
      status: subscription.status,
    });

  };

  return (
    <div className="admin-layout">

      <Sidebar />

      <main className="admin-main">

        <Header />

        <div className="dashboard-content">

          <div className="dashboard-panel">

            <h2>Subscription Management</h2>

            <p>
              Create and manage subscription plans for tenants.
            </p>

            {/* ================= FORM ================= */}

            <form
              onSubmit={handleSubmit}
              className="tenant-form"
            >

              <input
                type="text"
                name="plan_name"
                placeholder="Plan Name"
                value={formData.plan_name}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                required
              />

              <select
                name="duration"
                value={formData.duration}
                onChange={handleChange}
              >
                <option value="30 Days">
                  30 Days
                </option>

                <option value="90 Days">
                  90 Days
                </option>

                <option value="1 Year">
                  1 Year
                </option>
              </select>

              <input
                type="number"
                name="max_products"
                placeholder="Maximum Products"
                value={formData.max_products}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="max_users"
                placeholder="Maximum Users"
                value={formData.max_users}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>

              <button type="submit">
                {editId
                  ? "Update Subscription"
                  : "Add Subscription"}
              </button>

            </form>

            {/* ================= TABLE ================= */}

            <table className="tenant-table">

              <thead>

                <tr>

                  <th>ID</th>

                  <th>Plan</th>

                  <th>Price</th>

                  <th>Duration</th>

                  <th>Products</th>

                  <th>Users</th>

                  <th>Status</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {subscriptions.map((subscription) => (

                  <tr key={subscription.id}>

                    <td>
                      {subscription.id}
                    </td>

                    <td>
                      {subscription.plan_name}
                    </td>

                    <td>
                      ₹ {subscription.price}
                    </td>

                    <td>
                      {subscription.duration}
                    </td>

                    <td>
                      {subscription.max_products}
                    </td>

                    <td>
                      {subscription.max_users}
                    </td>

                    <td>
                      {subscription.status}
                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          handleEdit(subscription)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(subscription.id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Subscription;