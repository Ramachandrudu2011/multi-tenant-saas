import { useEffect, useState } from "react";
import CustomerNavbar from "../../components/layout/CustomerNavbar";
import { getMyOrders } from "../../services/order";

import "./MyOrders.css";

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ================= Fetch My Orders =================

    const fetchOrders = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await getMyOrders();

            console.log("MY ORDERS:", res.data);

            setOrders(res.data.orders || []);

        } catch (err) {

            console.log("My Orders Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load your orders."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchOrders();

    }, []);


    // ================= Status Class =================

    const getStatusClass = (status) => {

        return status
            ?.toLowerCase()
            .replace(/\s+/g, "-");

    };


    // ================= Status Icon =================

    const getStatusIcon = (status) => {

        switch (status) {

            case "Pending":
                return "⏳";

            case "Processing":
                return "🔄";

            case "Delivered":
                return "✅";

            case "Cancelled":
                return "❌";

            default:
                return "📦";

        }

    };


    return (

        <>

            <CustomerNavbar />


            <div className="my-orders-page">

                {/* ================= Header ================= */}

                <div className="my-orders-header">

                    <div>

                        <span className="orders-badge">
                            Order History
                        </span>

                        <h1>
                            My Orders 📦
                        </h1>

                        <p>
                            Track and view your previous orders.
                        </p>

                    </div>

                </div>


                {/* ================= Loading ================= */}

                {loading && (

                    <div className="orders-loading">

                        <div className="loading-icon">
                            ⏳
                        </div>

                        <h2>
                            Loading Orders...
                        </h2>

                        <p>
                            Please wait while we fetch your orders.
                        </p>

                    </div>

                )}


                {/* ================= Error ================= */}

                {!loading && error && (

                    <div className="no-orders">

                        <div className="no-orders-icon">
                            ⚠️
                        </div>

                        <h2>
                            Unable to Load Orders
                        </h2>

                        <p>
                            {error}
                        </p>

                        <button
                            className="retry-orders-btn"
                            onClick={fetchOrders}
                        >
                            Try Again
                        </button>

                    </div>

                )}


                {/* ================= No Orders ================= */}

                {!loading &&
                    !error &&
                    orders.length === 0 && (

                        <div className="no-orders">

                            <div className="no-orders-icon">
                                📦
                            </div>

                            <h2>
                                No Orders Yet
                            </h2>

                            <p>
                                You haven't placed any orders yet.
                            </p>

                            <a
                                href="/store"
                                className="shop-now-btn"
                            >
                                Start Shopping
                            </a>

                        </div>

                    )}


                {/* ================= Orders ================= */}

                {!loading &&
                    !error &&
                    orders.length > 0 && (

                        <div className="orders-list">

                            {orders.map((order) => (

                                <div
                                    className="order-card"
                                    key={order.id}
                                >

                                    {/* Order Header */}

                                    <div className="order-top">

                                        <div>

                                            <span className="order-label">
                                                Order ID
                                            </span>

                                            <h3>
                                                #ORD{order.id}
                                            </h3>

                                        </div>


                                        <span
                                            className={`order-status ${getStatusClass(
                                                order.status
                                            )}`}
                                        >

                                            {getStatusIcon(order.status)}

                                            {" "}

                                            {order.status}

                                        </span>

                                    </div>


                                    {/* Order Details */}

                                    <div className="order-details">


                                        {/* Product */}

                                        <div className="order-product">

                                            <div className="order-product-icon">
                                                📦
                                            </div>

                                            <div>

                                                <span>
                                                    Product
                                                </span>

                                                <strong>
                                                    {order.product_name}
                                                </strong>

                                            </div>

                                        </div>


                                        {/* Quantity */}

                                        <div className="order-info">

                                            <span>
                                                Quantity
                                            </span>

                                            <strong>
                                                {order.quantity}
                                            </strong>

                                        </div>


                                        {/* Total */}

                                        <div className="order-info">

                                            <span>
                                                Total
                                            </span>

                                            <strong>
                                                ₹{" "}
                                                {Number(
                                                    order.total_price
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}
                                            </strong>

                                        </div>


                                        {/* Date */}

                                        <div className="order-info">

                                            <span>
                                                Date
                                            </span>

                                            <strong>

                                                {order.created_at

                                                    ? new Date(
                                                        order.created_at
                                                    ).toLocaleDateString(
                                                        "en-IN",
                                                        {
                                                            day: "2-digit",
                                                            month: "short",
                                                            year: "numeric",
                                                        }
                                                    )

                                                    : "-"
                                                }

                                            </strong>

                                        </div>

                                    </div>


                                    {/* Status Tracking */}

                                    <div className="order-tracking">

                                        <div
                                            className={`tracking-step ${
                                                ["Pending", "Processing", "Delivered"]
                                                    .includes(order.status)
                                                    ? "active"
                                                    : ""
                                            }`}
                                        >

                                            <span>
                                                1
                                            </span>

                                            <p>
                                                Order Placed
                                            </p>

                                        </div>


                                        <div
                                            className={`tracking-line ${
                                                ["Processing", "Delivered"]
                                                    .includes(order.status)
                                                    ? "active"
                                                    : ""
                                            }`}
                                        />


                                        <div
                                            className={`tracking-step ${
                                                ["Processing", "Delivered"]
                                                    .includes(order.status)
                                                    ? "active"
                                                    : ""
                                            }`}
                                        >

                                            <span>
                                                2
                                            </span>

                                            <p>
                                                Processing
                                            </p>

                                        </div>


                                        <div
                                            className={`tracking-line ${
                                                order.status === "Delivered"
                                                    ? "active"
                                                    : ""
                                            }`}
                                        />


                                        <div
                                            className={`tracking-step ${
                                                order.status === "Delivered"
                                                    ? "active"
                                                    : ""
                                            }`}
                                        >

                                            <span>
                                                3
                                            </span>

                                            <p>
                                                Delivered
                                            </p>

                                        </div>

                                    </div>


                                    {/* Cancelled */}

                                    {order.status === "Cancelled" && (

                                        <div className="cancelled-message">

                                            ❌ This order has been cancelled.

                                        </div>

                                    )}

                                </div>

                            ))}

                        </div>

                    )}

            </div>

        </>

    );

}

export default MyOrders;