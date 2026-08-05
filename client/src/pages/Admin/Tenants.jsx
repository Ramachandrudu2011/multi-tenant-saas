import { useEffect, useState } from "react";
import { addTenant, getTenants, updateTenant, deleteTenant } from "../../services/tenant";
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

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const fetchTenants = async () => {
        try {
            const res = await getTenants();
            setTenants(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchTenants();
    }, []);

   const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        if (editId) {

            await updateTenant(editId, formData);

            alert("Tenant Updated");

            setEditId(null);

        } else {

            await addTenant(formData);

            alert("Tenant Added");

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

            await deleteTenant(id);

            alert("Tenant Deleted Successfully");

            fetchTenants();

        } catch (err) {

            console.log(err);

            alert("Delete Failed");

        }

    };

    const handleEdit = (tenant) => {

        setEditId(tenant.id);

        setFormData({
            company_name: tenant.company_name,
            owner_name: tenant.owner_name,
            email: tenant.email,
            phone: tenant.phone,
            address: tenant.address,
            plan: tenant.plan,
        });

    };


    return (
        <div className="admin-layout">

            <Sidebar />

            <main className="admin-main">

                <Header />

                <div className="dashboard-content">

                    <div className="dashboard-panel">

                        <h2>Tenant Management</h2>

                        <form className="tenant-form" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="company_name"
                                placeholder="Company Name"
                                value={formData.company_name}
                                onChange={handleChange}
                            />

                            <br /><br />

                            <input
                                type="text"
                                name="owner_name"
                                placeholder="Owner Name"
                                value={formData.owner_name}
                                onChange={handleChange}
                            />

                            <br /><br />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                            />

                            <br /><br />

                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />

                            <br /><br />

                            <textarea
                                name="address"
                                placeholder="Address"
                                value={formData.address}
                                onChange={handleChange}
                            />

                            <br /><br />

                            <select
                                name="plan"
                                value={formData.plan}
                                onChange={handleChange}
                            >
                                <option>Basic</option>
                                <option>Premium</option>
                                <option>Enterprise</option>
                            </select>

                            <br /><br />

                            <button type="submit">
                                Add Tenant
                            </button>

                        </form>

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
                                        <td>{tenant.id}</td>
                                        <td>{tenant.company_name}</td>
                                        <td>{tenant.owner_name}</td>
                                        <td>{tenant.email}</td>
                                        <td>{tenant.phone}</td>
                                        <td>{tenant.plan}</td>
                                        <td>{tenant.status}</td>
                                        <td>
                                            <button
                                                onClick={() => handleDelete(tenant.id)}
                                                className="delete-btn"
                                            >
                                                Delete
                                            </button>
                                        </td>

                                        <td>

                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(tenant)}
                                            >
                                                Edit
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

                            </tbody>

                        </table>

                    </div>

                </div>

            </main>

        </div>
    );
}
export default Tenants;