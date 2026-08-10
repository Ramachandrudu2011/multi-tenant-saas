import { useEffect, useState } from "react";
import CustomerNavbar from "../../components/layout/CustomerNavbar";
import { getMyOrders } from "../../services/order";

import "./MyOrders.css";

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);


    const fetchOrders = async () => {

        try {

            const res = await getMyOrders();

            console.log("MY ORDERS:", res.data);

            setOrders(res.data.orders || []);

        } catch (err) {

            console.log(
                "My Orders Error:",
                err
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchOrders();

    }, []);


    const getStatusClass = (status) => {

        return status
            ?.toLowerCase()
            .replace(" ", "-");

    };


    return (
        <>
            <CustomerNavbar />

            <div className="my-orders-page">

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


                {loading ? (

                    <div className="orders-loading">
                        <h2>
                            Loading Orders...
                        </h2>
                    </div>

                ) : orders.length === 0 ? (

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

                    </div>

                ) : (

                    <div className="orders-list">

                        {orders.map((order) => (

                            <div
                                className="order-card"
                                key={order.id}
                            >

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
                                        className={`order-status ${getStatusClass(order.status)}`}
                                    >
                                        {order.status}
                                    </span>

                                </div>


                                <div className="order-details">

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


                                    <div className="order-info">

                                        <span>
                                            Quantity
                                        </span>

                                        <strong>
                                            {order.quantity}
                                        </strong>

                                    </div>


                                    <div className="order-info">

                                        <span>
                                            Total
                                        </span>

                                        <strong>
                                            ₹ {Number(order.total_price).toLocaleString("en-IN")}
                                        </strong>

                                    </div>


                                    <div className="order-info">

                                        <span>
                                            Date
                                        </span>

                                        <strong>
                                            {order.created_at
                                                ? new Date(
                                                    order.created_at
                                                ).toLocaleDateString(
                                                    "en-IN"
                                                )
                                                : "-"
                                            }
                                        </strong>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>
        </>
    );

}

export default MyOrders;