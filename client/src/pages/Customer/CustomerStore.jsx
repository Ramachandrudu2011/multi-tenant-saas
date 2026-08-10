import { useEffect, useState } from "react";
import { getStoreProducts } from "../../services/product";
import { useCart } from "../../context/CartContext";
import CustomerNavbar from "../../components/layout/CustomerNavbar";
import "./CustomerStore.css";

function CustomerStore() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const fetchProducts = async () => {

        try {

            const res = await getStoreProducts();

            console.log("STORE PRODUCTS:", res.data);

            setProducts(res.data.products || []);

        } catch (err) {

            console.log("Store Products Error:", err);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchProducts();

    }, []);


    if (loading) {
    return (
        <>
            <CustomerNavbar />

            <div className="store-page">
                <h2>Loading Store...</h2>
            </div>
        </>
    );
}


    return (
    <>
        <CustomerNavbar />

        <div className="store-page">

            <div className="store-header">

                <div>
                    <span className="store-badge">
                        Online Store
                    </span>

                    <h1>Explore Products 🛍️</h1>

                    <p>
                        Browse products available in your store.
                    </p>
                </div>

            </div>


            {products.length === 0 ? (

                <div className="empty-store">

                    <h2>No Products Available</h2>

                    <p>
                        There are currently no active products
                        available in this store.
                    </p>

                </div>

            ) : (

                <div className="store-product-grid">

                    {products.map((product) => (

                        <div
                            className="store-product-card"
                            key={product.id}
                        >

                            <div className="product-icon">
                                📦
                            </div>

                            <div className="product-info">

                                <span className="product-category">
                                    {product.category}
                                </span>

                                <h2>
                                    {product.product_name}
                                </h2>

                                <h3>
                                    ₹ {Number(product.price).toLocaleString("en-IN")}
                                </h3>

                                <p>
                                    Stock: {product.stock}
                                </p>

                            </div>


                            <button
                                className="add-cart-btn"
                                onClick={() => {
                                    addToCart(product);
                                    alert(
                                        `${product.product_name} added to cart`
                                    );
                                }}
                            >
                                Add to Cart
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>
    </>
);
}

export default CustomerStore;