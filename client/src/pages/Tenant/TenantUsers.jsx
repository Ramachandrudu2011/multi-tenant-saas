import { useEffect, useState } from "react";

import {
    addUser,
    getUsers,
    updateUser,
    deleteUser,
} from "../../services/user";

import TenantSidebar from "../../components/layout/TenantSidebar";
import TenantHeader from "../../components/layout/TenantHeader";

import "../Admin/Dashboard.css";

function TenantUsers() {

    const [users, setUsers] = useState([]);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        status: 1,
    });


    // ================= Fetch Customers =================

    const fetchUsers = async () => {

        try {

            const res = await getUsers();

            console.log("Tenant Customers:", res.data);

            setUsers(res.data);

        } catch (err) {

            console.log(
                "Customers Error:",
                err.response?.data || err
            );

        }

    };


    useEffect(() => {

        fetchUsers();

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

                await updateUser(editId, formData);

                alert("Customer Updated");

                setEditId(null);

            } else {

                await addUser(formData);

                alert("Customer Added");

            }


            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                status: 1,
            });


            fetchUsers();

        } catch (err) {

            console.log(
                "Customer Save Error:",
                err.response?.data || err
            );

            alert(
                err.response?.data?.message ||
                "Something went wrong"
            );

        }

    };


    // ================= Edit =================

    const handleEdit = (user) => {

        setEditId(user.id);

        setFormData({
            name: user.name,
            email: user.email,
            phone: user.phone || "",
            password: "",
            status: user.status,
        });

    };


    // ================= Delete =================

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this customer?")) {
            return;
        }


        try {

            await deleteUser(id);

            alert("Customer Deleted");

            fetchUsers();

        } catch (err) {

            console.log(
                "Delete Error:",
                err.response?.data || err
            );

            alert("Delete Failed");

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
                            Customer Management
                        </h2>

                        <p>
                            Manage customers for your store.
                        </p>


                        {/* ================= FORM ================= */}

                        <form
                            onSubmit={handleSubmit}
                            className="tenant-form"
                        >

                            <input
                                type="text"
                                name="name"
                                placeholder="Customer Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />


                            <input
                                type="email"
                                name="email"
                                placeholder="Customer Email"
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
                                placeholder={
                                    editId
                                        ? "New Password"
                                        : "Password"
                                }
                                value={formData.password}
                                onChange={handleChange}
                                required={!editId}
                            />


                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >

                                <option value={1}>
                                    Active
                                </option>

                                <option value={0}>
                                    Inactive
                                </option>

                            </select>


                            <button type="submit">

                                {editId
                                    ? "Update Customer"
                                    : "Add Customer"
                                }

                            </button>

                        </form>


                        {/* ================= TABLE ================= */}

                        <table className="tenant-table">

                            <thead>

                                <tr>

                                    <th>ID</th>

                                    <th>Name</th>

                                    <th>Email</th>

                                    <th>Phone</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {users.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            style={{
                                                textAlign: "center",
                                            }}
                                        >
                                            No Customers Found
                                        </td>

                                    </tr>

                                ) : (

                                    users.map((user) => (

                                        <tr key={user.id}>

                                            <td>
                                                {user.id}
                                            </td>

                                            <td>
                                                {user.name}
                                            </td>

                                            <td>
                                                {user.email}
                                            </td>

                                            <td>
                                                {user.phone || "-"}
                                            </td>

                                            <td>

                                                {Number(user.status) === 1
                                                    ? "Active"
                                                    : "Inactive"
                                                }

                                            </td>

                                            <td>

                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        handleEdit(user)
                                                    }
                                                >
                                                    Edit
                                                </button>


                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDelete(user.id)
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

            </main>

        </div>

    );

}

export default TenantUsers;