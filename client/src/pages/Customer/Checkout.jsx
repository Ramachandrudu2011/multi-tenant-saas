import { useState } from "react";
import { useNavigate } from "react-router-dom";

import CustomerNavbar from "../../components/layout/CustomerNavbar";
import { useCart } from "../../context/CartContext";
import { addOrder } from "../../services/order";

import "./Checkout.css";

function Checkout() {

    const navigate = useNavigate();

    const {
        cart,
        cartTotal,
        clearCart,
    } = useCart();


    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );


    const [formData, setFormData] = useState({
        customer_name: user?.name || "",
        phone: user?.phone || "",
        address: "",
    });


    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };


    const handlePlaceOrder = async (e) => {

        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty");
            return;
        }


        setLoading(true);

        try {

            /*
             * Abhi ek cart item = ek order.
             *
             * Baad mein hum multiple products ko
             * single order/order_items architecture
             * mein convert kar sakte hain.
             */

            for (const item of cart) {

                const totalPrice =
                    Number(item.price) * item.quantity;


                await addOrder({

    product_id: item.id,

    customer_name:
        formData.customer_name,

    quantity:
        item.quantity,

    status:
        "Pending",

});

            }


            alert("Order Placed Successfully 🎉");

            clearCart();

            navigate("/my-orders");

        } catch (err) {

            console.log(
                "PLACE ORDER ERROR:",
                err
            );

            alert(
                err.response?.data?.message ||
                "Failed to place order"
            );

        } finally {

            setLoading(false);

        }

    };


    if (cart.length === 0) {

        return (
            <>
                <CustomerNavbar />

                <div className="checkout-empty">

                    <h2>
                        Your cart is empty 🛒
                    </h2>

                    <button
                        onClick={() =>
                            navigate("/store")
                        }
                    >
                        Go to Store
                    </button>

                </div>
            </>
        );

    }


    return (
        <>
            <CustomerNavbar />

            <div className="checkout-page">

                <div className="checkout-header">

                    <span className="checkout-badge">
                        Checkout
                    </span>

                    <h1>
                        Complete Your Order
                    </h1>

                    <p>
                        Enter your details and place your order.
                    </p>

                </div>


                <div className="checkout-layout">

                    {/* ================= Customer Details ================= */}

                    <form
                        className="checkout-form"
                        onSubmit={handlePlaceOrder}
                    >

                        <h2>
                            Customer Details
                        </h2>


                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="customer_name"
                            value={formData.customer_name}
                            onChange={handleChange}
                            required
                        />


                        <label>
                            Phone
                        </label>

                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />


                        <label>
                            Delivery Address
                        </label>

                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter delivery address"
                            rows="4"
                            required
                        />


                        <button
                            type="submit"
                            className="place-order-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Placing Order..."
                                : "Place Order"
                            }
                        </button>

                    </form>


                    {/* ================= Order Summary ================= */}

                    <div className="checkout-summary">

                        <h2>
                            Order Summary
                        </h2>


                        {cart.map((item) => (

                            <div
                                className="checkout-item"
                                key={item.id}
                            >

                                <div>

                                    <strong>
                                        {item.product_name}
                                    </strong>

                                    <p>
                                        ₹ {Number(item.price).toLocaleString("en-IN")}
                                        {" × "}
                                        {item.quantity}
                                    </p>

                                </div>


                                <strong>
                                    ₹ {(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                                </strong>

                            </div>

                        ))}


                        <hr />


                        <div className="checkout-total">

                            <span>
                                Total
                            </span>

                            <strong>
                                ₹ {cartTotal.toLocaleString("en-IN")}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );

}

export default Checkout;