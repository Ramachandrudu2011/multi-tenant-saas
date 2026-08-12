import { useEffect, useState } from "react";

import {
    addOrder,
    getOrders,
    updateOrder,
    deleteOrder,
} from "../../services/order";

import TenantSidebar from "../../components/layout/TenantSidebar";
import TenantHeader from "../../components/layout/TenantHeader";

import "../Admin/Dashboard.css";

function TenantOrders() {

    const [orders, setOrders] = useState([]);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        customer_name: "",
        product_name: "",
        quantity: "",
        total_price: "",
        status: "Pending",
    });


    // ================= Fetch Orders =================

    const fetchOrders = async () => {

        try {

            const res = await getOrders();

            console.log("Tenant Orders:", res.data);

            setOrders(res.data);

        } catch (err) {

            console.log(
                "Tenant Orders Error:",
                err.response?.data || err
            );

        }

    };


    useEffect(() => {

        fetchOrders();

    }, []);


    // ================= Input Change =================

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };


    // ================= Add / Update =================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editId) {

                await updateOrder(editId, formData);

                alert("Order Updated");

                setEditId(null);

            } else {

                await addOrder(formData);

                alert("Order Added");

            }


            setFormData({
                customer_name: "",
                product_name: "",
                quantity: "",
                total_price: "",
                status: "Pending",
            });


            fetchOrders();

        } catch (err) {

            console.log(
                "Order Save Error:",
                err.response?.data || err
            );

            alert(
                err.response?.data?.message ||
                "Something went wrong"
            );

        }

    };


    // ================= Edit =================

    const handleEdit = (order) => {

        setEditId(order.id);

        setFormData({
            customer_name: order.customer_name,
            product_name: order.product_name,
            quantity: order.quantity,
            total_price: order.total_price,
            status: order.status,
        });

    };


    // ================= Delete =================

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this order?")) {
            return;
        }


        try {

            await deleteOrder(id);

            alert("Order Deleted");

            fetchOrders();

        } catch (err) {

            console.log(
                "Delete Error:",
                err.response?.data || err
            );

            alert("Delete Failed");

        }

    };

    const handleStatusChange = async (order) => {

        let nextStatus = "";

        if (order.status === "Pending") {
            nextStatus = "Processing";
        }
        else if (order.status === "Processing") {
            nextStatus = "Delivered";
        }
        else {
            return;
        }

        try {

            await updateOrder(order.id, {
                customer_name: order.customer_name,
                product_name: order.product_name,
                quantity: order.quantity,
                total_price: order.total_price,
                status: nextStatus,
            });

            alert(`Order status changed to ${nextStatus}`);

            fetchOrders();

        } catch (err) {

            console.log("STATUS UPDATE ERROR:", err);

            alert("Failed to update order status");

        }
    };

    const handleCancelOrder = async (order) => {

        if (order.status === "Delivered" || order.status === "Cancelled") {
            return;
        }

        if (!window.confirm("Cancel this order?")) {
            return;
        }

        try {

            await updateOrder(order.id, {
                customer_name: order.customer_name,
                product_name: order.product_name,
                quantity: order.quantity,
                total_price: order.total_price,
                status: "Cancelled",
            });

            alert("Order Cancelled");

            fetchOrders();

        } catch (err) {

            console.log("CANCEL ORDER ERROR:", err);

            alert("Failed to cancel order");

        }
    };


    return (

        <div className="admin-layout">

            <TenantSidebar />

            <main className="admin-main">

                <TenantHeader />

                <div className="dashboard-content">

                    <div className="dashboard-panel">

                        <h2>
                            Order Management
                        </h2>

                        <p>
                            Manage orders for your store.
                        </p>

                        {/* ================= TABLE ================= */}

                        <table className="tenant-table">

                            <thead>

                                <tr>

                                    <th>ID</th>

                                    <th>Customer</th>

                                    <th>Product</th>

                                    <th>Quantity</th>

                                    <th>Total Price</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {orders.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            style={{
                                                textAlign: "center",
                                            }}
                                        >
                                            No orders found
                                        </td>

                                    </tr>

                                ) : (

                                    orders.map((order) => (

                                        <tr key={order.id}>

                                            <td>
                                                {order.id}
                                            </td>

                                            <td>
                                                {order.customer_name}
                                            </td>

                                            <td>
                                                {order.product_name}
                                            </td>

                                            <td>
                                                {order.quantity}
                                            </td>

                                            <td>
                                                ₹ {order.total_price}
                                            </td>

                                            <td>
                                                {order.status}
                                            </td>

                                            <td className="order-actions">

                                                {order.status === "Pending" && (

                                                    <>

                                                        <button
                                                            className="status-btn processing-btn"
                                                            onClick={() => handleStatusChange(order)}
                                                        >
                                                            Start Processing
                                                        </button>

                                                        <button
                                                            className="status-btn cancel-btn"
                                                            onClick={() => handleCancelOrder(order)}
                                                        >
                                                            Cancel
                                                        </button>

                                                    </>

                                                )}


                                                {order.status === "Processing" && (

                                                    <>

                                                        <button
                                                            className="status-btn delivered-btn"
                                                            onClick={() => handleStatusChange(order)}
                                                        >
                                                            Mark Delivered
                                                        </button>

                                                        <button
                                                            className="status-btn cancel-btn"
                                                            onClick={() => handleCancelOrder(order)}
                                                        >
                                                            Cancel
                                                        </button>

                                                    </>

                                                )}


                                                {order.status === "Delivered" && (

                                                    <span className="completed-status">
                                                        ✓ Completed
                                                    </span>

                                                )}


                                                {order.status === "Cancelled" && (

                                                    <span className="cancelled-status">
                                                        ✕ Cancelled
                                                    </span>

                                                )}

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </main>

        </div>

    );

}

export default TenantOrders;