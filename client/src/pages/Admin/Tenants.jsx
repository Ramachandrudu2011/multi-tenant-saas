import { useEffect, useState } from "react";

import {
    addTenant,
    getTenants,
    updateTenant,
    deleteTenant,
    suspendTenant,
    activateTenant,
} from "../../services/tenant";

import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";

import "./Dashboard.css";


function Tenants() {

    const [tenants, setTenants] = useState([]);
    const [editId, setEditId] = useState(null);


    const [formData, setFormData] = useState({
        company_name: "",
        owner_name: "",
        email: "",
        phone: "",
        address: "",
        plan: "Basic",
    });


    // ================= Fetch Tenants =================

    const fetchTenants = async () => {

        try {

            const res = await getTenants();

            setTenants(res.data);

        } catch (err) {

            console.log("FETCH TENANTS ERROR:", err);

        }

    };


    useEffect(() => {

        fetchTenants();

    }, []);


    // ================= Handle Input =================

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

                await updateTenant(editId, formData);

                alert("Tenant Updated Successfully");

                setEditId(null);

            } else {

                await addTenant(formData);

                alert("Tenant Added Successfully");

            }


            setFormData({
                company_name: "",
                owner_name: "",
                email: "",
                phone: "",
                address: "",
                plan: "Basic",
            });


            fetchTenants();

        } catch (err) {

            console.log("TENANT SAVE ERROR:", err);

            alert("Something went wrong");

        }

    };


    // ================= Edit =================

    const handleEdit = (tenant) => {

        setEditId(tenant.id);

        setFormData({

            company_name: tenant.company_name || "",
            owner_name: tenant.owner_name || "",
            email: tenant.email || "",
            phone: tenant.phone || "",
            address: tenant.address || "",
            plan: tenant.plan || "Basic",

        });

    };


    // ================= Delete =================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this tenant?"
        );

        if (!confirmDelete) return;


        try {

            await deleteTenant(id);

            alert("Tenant Deleted Successfully");

            fetchTenants();

        } catch (err) {

            console.log("DELETE TENANT ERROR:", err);

            alert("Delete Failed");

        }

    };

    const handleStatusChange = async (tenant) => {
        try {

            const newStatus =
                tenant.status === "Active"
                    ? "Suspended"
                    : "Active";

            await updateTenant(tenant.id, {
                company_name: tenant.company_name,
                owner_name: tenant.owner_name,
                email: tenant.email,
                phone: tenant.phone,
                address: tenant.address,
                plan: tenant.plan,
                status: newStatus,
            });

            alert(
                newStatus === "Active"
                    ? "Tenant Activated Successfully"
                    : "Tenant Suspended Successfully"
            );

            fetchTenants();

        } catch (err) {

            console.log(err);

            alert("Status Update Failed");

        }
    };
    // ================= Suspend =================

    const handleSuspend = async (id) => {

        const confirmSuspend = window.confirm(
            "Are you sure you want to suspend this tenant?"
        );

        if (!confirmSuspend) return;


        try {

            await suspendTenant(id);

            alert("Tenant Suspended Successfully");

            fetchTenants();

        } catch (err) {

            console.log("SUSPEND TENANT ERROR:", err);

            alert("Failed to suspend tenant");

        }

    };


    // ================= Activate =================

    const handleActivate = async (id) => {

        const confirmActivate = window.confirm(
            "Are you sure you want to activate this tenant?"
        );

        if (!confirmActivate) return;


        try {

            await activateTenant(id);

            alert("Tenant Activated Successfully");

            fetchTenants();

        } catch (err) {

            console.log("ACTIVATE TENANT ERROR:", err);

            alert("Failed to activate tenant");

        }

    };


    return (

        <div className="admin-layout">

            <Sidebar />


            <main className="admin-main">

                <Header />


                <div className="dashboard-content">

                    <div className="dashboard-panel">


                        <h2>Tenant Management</h2>


                        {/* ================= Tenant Form ================= */}

                        <form
                            className="tenant-form"
                            onSubmit={handleSubmit}
                        >

                            <input
                                type="text"
                                name="company_name"
                                placeholder="Company Name"
                                value={formData.company_name}
                                onChange={handleChange}
                                required
                            />


                            <input
                                type="text"
                                name="owner_name"
                                placeholder="Owner Name"
                                value={formData.owner_name}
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


                            <textarea
                                name="address"
                                placeholder="Address"
                                value={formData.address}
                                onChange={handleChange}
                            />


                            <select
                                name="plan"
                                value={formData.plan}
                                onChange={handleChange}
                            >

                                <option value="Basic">
                                    Basic
                                </option>

                                <option value="Premium">
                                    Premium
                                </option>

                                <option value="Enterprise">
                                    Enterprise
                                </option>

                            </select>


                            <button type="submit">

                                {editId
                                    ? "Update Tenant"
                                    : "Add Tenant"
                                }

                            </button>


                            {editId && (

                                <button
                                    type="button"
                                    onClick={() => {

                                        setEditId(null);

                                        setFormData({
                                            company_name: "",
                                            owner_name: "",
                                            email: "",
                                            phone: "",
                                            address: "",
                                            plan: "Basic",
                                        });

                                    }}
                                >
                                    Cancel Edit
                                </button>

                            )}

                        </form>


                        {/* ================= Tenant Table ================= */}

                        <table className="tenant-table">

                            <thead>

                                <tr>

                                    <th>ID</th>

                                    <th>Company</th>

                                    <th>Owner</th>

                                    <th>Email</th>

                                    <th>Phone</th>

                                    <th>Plan</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {tenants.map((tenant) => (

                                    <tr key={tenant.id}>


                                        <td>
                                            {tenant.id}
                                        </td>


                                        <td>
                                            {tenant.company_name}
                                        </td>


                                        <td>
                                            {tenant.owner_name}
                                        </td>


                                        <td>
                                            {tenant.email}
                                        </td>


                                        <td>
                                            {tenant.phone}
                                        </td>


                                        <td>
                                            {tenant.plan}
                                        </td>


                                        {/* ================= Status ================= */}

                                        <td>

                                            <span
                                                className={
                                                    tenant.status === "Active"
                                                        ? "status-active"
                                                        : "status-suspended"
                                                }
                                            >
                                                {tenant.status}
                                            </span>

                                        </td>


                                        {/* ================= Actions ================= */}

                                        <td>

                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(tenant)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className={
                                                    tenant.status === "Active"
                                                        ? "suspend-btn"
                                                        : "activate-btn"
                                                }
                                                onClick={() => handleStatusChange(tenant)}
                                            >
                                                {tenant.status === "Active"
                                                    ? "Suspend"
                                                    : "Activate"}
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(tenant.id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}


                                {tenants.length === 0 && (

                                    <tr>

                                        <td
                                            colSpan="8"
                                            style={{
                                                textAlign: "center",
                                                padding: "30px",
                                            }}
                                        >

                                            No tenants found.

                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>


                    </div>

                </div>

            </main>

        </div>

    );

}


export default Tenants;