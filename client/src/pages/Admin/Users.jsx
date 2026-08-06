import { useEffect, useState } from "react";
import {
    addUser,
    getUsers,
    updateUser,
    deleteUser,
} from "../../services/user";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import "./Dashboard.css";

function Users() {
    const [users, setUsers] = useState([]);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "customer",
        status: 1,
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const fetchUsers = async () => {
        try {
            const res = await getUsers();
            setUsers(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (editId) {

                await updateUser(editId, formData);

                alert("Product Updated");

                setEditId(null);

            } else {

                await addUser(formData);
                alert("Product Added");

            }

            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                role: "customer",
                status: 1,
            });

            fetchUsers();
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

            await deleteUser(id);

            alert("Product Deleted Successfully");

            fetchUsers();
        } catch (err) {

            console.log(err);

            alert("Delete Failed");

        }

    };

    const handleEdit = (user) => {

        setEditId(user.id);

        setFormData({
            name: user.name,
            email: user.email,
            phone: user.phone,
            password: "",
            role: user.role,
            status: user.status,
        });

    };


    return (
        <div className="admin-layout">

            <Sidebar />

            <main className="admin-main">

                <Header />

                <div className="dashboard-content">

                    <div className="dashboard-panel">

                        <h2>User Management</h2>

                        <form onSubmit={handleSubmit} className="tenant-form">

                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required={!editId}
                            />

                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="admin">Admin</option>
                                <option value="tenant">Tenant</option>
                                <option value="customer">Customer</option>
                            </select>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value={1}>Active</option>
                                <option value={0}>Inactive</option>
                            </select>

                            <button type="submit">
                                {editId ? "Update User" : "Add User"}
                            </button>

                        </form>

                        <table className="tenant-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {users.map((user) => (

                                    <tr key={user.id}>

                                        <td>{user.id}</td>

                                        <td>{user.name}</td>

                                        <td>{user.email}</td>

                                        <td>{user.phone}</td>

                                        <td>{user.role}</td>

                                        <td>
                                            {user.status == 1 ? "Active" : "Inactive"}
                                        </td>

                                        <td>
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </td>

                                        <td>

                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(user)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(user.id)}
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
export default Users;