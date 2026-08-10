import { Link } from "react-router-dom";
import CustomerNavbar from "../../components/layout/CustomerNavbar";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {

    const {
        cart,
        removeFromCart,
        updateQuantity,
        cartTotal,
    } = useCart();


    return (
        <>
            <CustomerNavbar />

            <div className="cart-page">

                <div className="cart-header">

                    <div>
                        <span className="cart-badge">
                            Shopping Cart
                        </span>

                        <h1>Your Cart 🛒</h1>

                        <p>
                            Review your selected products before checkout.
                        </p>
                    </div>

                    <Link to="/store" className="continue-shopping">
                        ← Continue Shopping
                    </Link>

                </div>


                {cart.length === 0 ? (

                    <div className="empty-cart">

                        <div className="empty-cart-icon">
                            🛒
                        </div>

                        <h2>Your cart is empty</h2>

                        <p>
                            Add some products from the store to continue.
                        </p>

                        <Link
                            to="/store"
                            className="shop-now-btn"
                        >
                            Browse Products
                        </Link>

                    </div>

                ) : (

                    <div className="cart-layout">

                        {/* ================= Cart Items ================= */}

                        <div className="cart-items">

                            {cart.map((item) => (

                                <div
                                    className="cart-item"
                                    key={item.id}
                                >

                                    <div className="cart-product-icon">
                                        📦
                                    </div>


                                    <div className="cart-product-info">

                                        <span>
                                            {item.category}
                                        </span>

                                        <h2>
                                            {item.product_name}
                                        </h2>

                                        <p>
                                            ₹ {Number(item.price).toLocaleString("en-IN")}
                                        </p>

                                    </div>


                                    <div className="quantity-control">

                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity - 1
                                                )
                                            }
                                        >
                                            −
                                        </button>

                                        <strong>
                                            {item.quantity}
                                        </strong>

                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>


                                    <div className="cart-item-total">

                                        <strong>
                                            ₹ {(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                                        </strong>

                                    </div>


                                    <button
                                        className="remove-cart-btn"
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            ))}

                        </div>


                        {/* ================= Summary ================= */}

                        <div className="cart-summary">

                            <h2>
                                Order Summary
                            </h2>

                            <div className="summary-row">

                                <span>
                                    Items
                                </span>

                                <strong>
                                    {cart.reduce(
                                        (total, item) =>
                                            total + item.quantity,
                                        0
                                    )}
                                </strong>

                            </div>


                            <div className="summary-row">

                                <span>
                                    Subtotal
                                </span>

                                <strong>
                                    ₹ {cartTotal.toLocaleString("en-IN")}
                                </strong>

                            </div>


                            <div className="summary-row">

                                <span>
                                    Delivery
                                </span>

                                <strong>
                                    Free
                                </strong>

                            </div>


                            <hr />


                            <div className="summary-total">

                                <span>
                                    Total
                                </span>

                                <strong>
                                    ₹ {cartTotal.toLocaleString("en-IN")}
                                </strong>

                            </div>


                            <Link
                                to="/checkout"
                                className="checkout-btn"
                            >
                                Proceed to Checkout →
                            </Link>

                        </div>

                    </div>

                )}

            </div>
        </>
    );
}

export default Cart;