import { useEffect, useState } from "react";
import {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
} from "../../services/product";
import TenantSidebar from "../../components/layout/TenantSidebar";
import TenantHeader from "../../components/layout/TenantHeader";
import "./Dashboard.css";

function Products() {
    const [products, setProducts] = useState([]);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        product_name: "",
        category: "",
        price: "",
        stock: "",
        status: "Active",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const fetchProducts = async () => {
        try {
            const res = await getProducts();
            setProducts(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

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

            console.log(err);
            alert("Something went wrong");

        }
    };
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this tenant?"
        );

        if (!confirmDelete) return;

        try {

            await deleteProduct(id);

            alert("Product Deleted Successfully");

            fetchProducts();
        } catch (err) {

            console.log(err);

            alert("Delete Failed");

        }

    };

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


    return (
        <div className="tenant-layout">

            <TenantSidebar />

            <main className="tenant-main">

                <TenantHeader />


                <div className="tenant-content">

                    <div className="dashboard-panel">

                        <h2>Product Management</h2>

                        <form onSubmit={handleSubmit} className="tenant-form">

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
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>

                            <button type="submit">
                                {editId ? "Update Product" : "Add Product"}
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

                                {products.map((product) => (

                                    <tr key={product.id}>

                                        <td>{product.id}</td>

                                        <td>{product.product_name}</td>

                                        <td>{product.category}</td>

                                        <td>₹ {product.price}</td>

                                        <td>{product.stock}</td>

                                        <td>{product.status}</td>

                                        <td>

                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(product)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(product.id)}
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
export default Products;