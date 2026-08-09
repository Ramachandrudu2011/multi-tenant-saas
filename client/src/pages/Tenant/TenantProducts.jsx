import { useEffect, useState } from "react";

import {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
} from "../../services/product";

import TenantSidebar from "../../components/layout/TenantSidebar";
import TenantHeader from "../../components/layout/TenantHeader";

import "./TenantDashboard";

function TenantProducts() {

    const [products, setProducts] = useState([]);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        product_name: "",
        category: "",
        price: "",
        stock: "",
        status: "Active",
    });

    // ================= Fetch Products =================

    const fetchProducts = async () => {

        try {

            const res = await getProducts();

            setProducts(res.data);

        } catch (err) {

            console.log("Products Error:", err);

        }

    };

    useEffect(() => {

        fetchProducts();

    }, []);

    // ================= Input Change =================

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    // ================= Add / Update Product =================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editId) {

                await updateProduct(editId, formData);

                alert("Product Updated");

                setEditId(null);

            } else {

                await addProduct(formData);

                alert("Product Added");

            }

            setFormData({
                product_name: "",
                category: "",
                price: "",
                stock: "",
                status: "Active",
            });

            fetchProducts();

        } catch (err) {

            console.log("Product Submit Error:", err);

            alert(
                err.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    // ================= Edit Product =================

    const handleEdit = (product) => {

        setEditId(product.id);

        setFormData({
            product_name: product.product_name,
            category: product.category,
            price: product.price,
            stock: product.stock,
            status: product.status,
        });

    };

    // ================= Delete Product =================

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this product?")) {
            return;
        }

        try {

            await deleteProduct(id);

            alert("Product Deleted");

            fetchProducts();

        } catch (err) {

            console.log("Delete Error:", err);

            alert(
                err.response?.data?.message ||
                "Delete Failed"
            );

        }

    };

    // ================= Cancel Edit =================

    const handleCancelEdit = () => {

        setEditId(null);

        setFormData({
            product_name: "",
            category: "",
            price: "",
            stock: "",
            status: "Active",
        });

    };

    return (

        <div className="tenant-layout">

            {/* ================= TENANT SIDEBAR ================= */}

            <TenantSidebar />

            {/* ================= MAIN CONTENT ================= */}

            <main className="tenant-main">

                {/* ================= TENANT HEADER ================= */}

                <TenantHeader />

                {/* ================= PAGE CONTENT ================= */}

                <div className="tenant-content">

                    <div className="tenant-panel">

                        <h2>
                            Product Management
                        </h2>

                        <p>
                            Manage products for your store.
                        </p>

                        {/* ================= PRODUCT FORM ================= */}

                        <form
                            onSubmit={handleSubmit}
                            className="tenant-form"
                        >

                            <input
                                type="text"
                                name="product_name"
                                placeholder="Product Name"
                                value={formData.product_name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="category"
                                placeholder="Category"
                                value={formData.category}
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

                            <input
                                type="number"
                                name="stock"
                                placeholder="Stock"
                                value={formData.stock}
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
                                    ? "Update Product"
                                    : "Add Product"
                                }

                            </button>

                            {editId && (

                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                >
                                    Cancel
                                </button>

                            )}

                        </form>

                        {/* ================= PRODUCT TABLE ================= */}

                        <div className="table-wrapper">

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

                                    {products.length === 0 ? (

                                        <tr>

                                            <td
                                                colSpan="7"
                                                style={{
                                                    textAlign: "center",
                                                }}
                                            >
                                                No Products Found
                                            </td>

                                        </tr>

                                    ) : (

                                        products.map((product) => (

                                            <tr key={product.id}>

                                                <td>
                                                    {product.id}
                                                </td>

                                                <td>
                                                    {product.product_name}
                                                </td>

                                                <td>
                                                    {product.category}
                                                </td>

                                                <td>
                                                    ₹ {product.price}
                                                </td>

                                                <td>
                                                    {product.stock}
                                                </td>

                                                <td>
                                                    {product.status}
                                                </td>

                                                <td>

                                                    <button
                                                        type="button"
                                                        className="edit-btn"
                                                        onClick={() =>
                                                            handleEdit(product)
                                                        }
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="delete-btn"
                                                        onClick={() =>
                                                            handleDelete(product.id)
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </main>

        </div>

    );

}

export default TenantProducts;