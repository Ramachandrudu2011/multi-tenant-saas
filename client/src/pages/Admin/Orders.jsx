import { useEffect, useState } from "react";
import {
    addOrder,
    getOrders,
    updateOrder,
    deleteOrder,
} from "../../services/order";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import "./Dashboard.css";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        customer_name: "",
        product_name: "",
        quantity: "",
        total_price: "",
        status: "Pending",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
const fetchOrders = async () => {
    console.log("🔥 FETCH ORDERS CALLED");

    try {
        const token = localStorage.getItem("token");

        console.log("🔥 ORDER TOKEN:", token);

        const res = await getOrders();

        console.log("🔥 ORDER RESPONSE:", res.data);

        setOrders(res.data);

    } catch (err) {
        console.log("🔥 ORDER ERROR:", err);
    }
};

useEffect(() => {
    console.log("🔥 ORDERS PAGE LOADED");
    fetchOrders();
}, []);

    useEffect(() => {
        fetchOrders();
    }, []);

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
            console.log(err);
            alert("Something went wrong");
        }
    };
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this order?")) return;

        try {
            await deleteOrder(id);
            alert("Order Deleted");
            fetchOrders();
        } catch (err) {
            console.log(err);
        }
    };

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


    return (
        <div className="admin-layout">

            <Sidebar />

            <main className="admin-main">

                <Header />

                <div className="dashboard-content">

                    <div className="dashboard-panel">

                        <h2>Order Management</h2>

                        <form onSubmit={handleSubmit} className="tenant-form">

                            <input
                                type="text"
                                name="customer_name"
                                placeholder="Customer Name"
                                value={formData.customer_name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="product_name"
                                placeholder="Product Name"
                                value={formData.product_name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="number"
                                name="quantity"
                                placeholder="Quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="number"
                                name="total_price"
                                placeholder="Total Price"
                                value={formData.total_price}
                                onChange={handleChange}
                                required
                            />

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Processing">Processing</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>

                            <button type="submit">
                                {editId ? "Update Order" : "Add Order"}
                            </button>

                        </form>

                        <table className="tenant-table">
                            <thead>

                                <tr>
                                    <th>ID</th>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {orders.map((order) => (

                                    <tr key={order.id}>

                                        <td>{order.id}</td>

                                        <td>{order.customer_name}</td>

                                        <td>{order.product_name}</td>

                                        <td>{order.quantity}</td>

                                        <td>₹ {order.total_price}</td>

                                        <td>{order.status}</td>

                                        <td>

                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(order)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(order.id)}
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
export default Orders;