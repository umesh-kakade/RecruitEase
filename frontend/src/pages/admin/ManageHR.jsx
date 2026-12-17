
import { useEffect, useState } from "react";
import {
    Users,
    UserPlus,
    RefreshCw,
    Pencil,
    Trash2
} from "lucide-react";

import { getHR, createHR } from "../../services/adminService";
import api from "../../services/api";
import AdminSidebar from "../../components/admin/AdminSidebar";

import "../../styles/Admin.css";
import "./ManageHR.css";

function ManageHR() {
    const [hrList, setHrList] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const fetchHR = async () => {
        try {
            setLoading(true);
            const response = await getHR();
            setHrList(response.data);
            setError("");
        } catch (err) {
            setError("Unable to load HR accounts.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHR();
    }, []);

    const resetForm = () => {
        setFormData({
            name: "",
            email: "",
            password: ""
        });
        setEditingId(null);
        setShowForm(false);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Open form for creating HR
    const handleAddHR = () => {
        resetForm();
        setError("");
        setSuccess("");
        setShowForm(true);
    };

    // Open form for editing HR
    const handleEdit = (hr) => {
        setFormData({
            name: hr.name || "",
            email: hr.email || "",
            password: ""
        });

        setEditingId(hr.id);
        setShowForm(true);
        setError("");
        setSuccess("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Create or update HR
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);
        setError("");
        setSuccess("");

        try {
            if (editingId) {
                await api.put(`/admin/hr/${editingId}`, formData);
                setSuccess("HR account updated successfully!");
            } else {
                await createHR(formData);
                setSuccess("HR account created successfully!");
            }

            resetForm();
            await fetchHR();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                (editingId
                    ? "Failed to update HR account."
                    : "Failed to create HR account.")
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Delete HR
    const handleDelete = async (hr) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete HR account "${hr.name}"?`
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await api.delete(`/admin/hr/${hr.id}`);

            setSuccess("HR account deleted successfully!");

            if (editingId === hr.id) {
                resetForm();
            }

            await fetchHR();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete HR account. Check whether this HR has associated records."
            );
        }
    };

    return (
        <div className="admin-page-layout">
            <AdminSidebar />

            <main className="admin-content admin-hr-page">

                <div className="admin-hr-header">
                    <div>
                        <div className="admin-hr-breadcrumb">
                            <Users size={16} />
                            <span>Admin</span>
                            <span>/</span>
                            <span>Manage HR</span>
                        </div>

                        <h1>HR Management</h1>
                        <p>
                            Create and manage your recruitment team accounts.
                        </p>
                    </div>

                    <div className="admin-hr-header-actions">
                        <button
                            className="admin-hr-refresh"
                            onClick={fetchHR}
                            disabled={loading}
                        >
                            <RefreshCw size={17} />
                            {loading ? "Loading..." : "Refresh"}
                        </button>

                        <button
                            className="admin-hr-add"
                            onClick={showForm ? resetForm : handleAddHR}
                        >
                            <UserPlus size={18} />
                            {showForm ? "Cancel" : "Add HR"}
                        </button>
                    </div>
                </div>

                <div className="admin-hr-summary">
                    <div className="admin-hr-summary-icon">
                        <Users size={23} />
                    </div>
                    <div>
                        <span>Total HR Accounts</span>
                        <h2>{loading ? "..." : hrList.length}</h2>
                    </div>
                </div>

                {error && (
                    <div className="admin-hr-alert error-msg">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="admin-hr-alert success-msg">
                        {success}
                    </div>
                )}

                {showForm && (
                    <section className="admin-hr-form-card">
                        <div className="admin-hr-card-heading">
                            <div>
                                <h2>
                                    {editingId
                                        ? "Edit HR Account"
                                        : "Create HR Account"}
                                </h2>

                                <p>
                                    {editingId
                                        ? "Update the HR account details."
                                        : "Enter the details to add a new HR member."}
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="admin-hr-form-grid">

                                <div className="admin-hr-field">
                                    <label htmlFor="hr-name">
                                        Full Name
                                    </label>

                                    <input
                                        id="hr-name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter HR name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="admin-hr-field">
                                    <label htmlFor="hr-email">
                                        Email Address
                                    </label>

                                    <input
                                        id="hr-email"
                                        type="email"
                                        name="email"
                                        placeholder="Enter email address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="admin-hr-field admin-hr-password-field">
                                    <label htmlFor="hr-password">
                                        Password
                                        {editingId && " (Optional)"}
                                    </label>

                                    <input
                                        id="hr-password"
                                        type="password"
                                        name="password"
                                        placeholder={
                                            editingId
                                                ? "Leave blank to keep current password"
                                                : "Minimum 8 characters"
                                        }
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength={8}
                                        required={!editingId}
                                    />
                                </div>

                            </div>

                            <div className="admin-hr-form-actions">
                                <button
                                    type="button"
                                    className="admin-hr-cancel"
                                    onClick={resetForm}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="admin-hr-add"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? "Saving..."
                                        : editingId
                                            ? "Update HR Account"
                                            : "Create HR Account"}
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                <section className="admin-hr-table-card">
                    <div className="admin-hr-card-heading">
                        <div>
                            <h2>All HR Accounts</h2>
                            <p>
                                Manage registered HR members on your platform.
                            </p>
                        </div>

                        <span className="admin-hr-count">
                            {hrList.length} Accounts
                        </span>
                    </div>

                    {loading ? (
                        <p className="admin-hr-loading">
                            Loading HR accounts...
                        </p>
                    ) : (
                        <div className="admin-hr-table-wrapper">
                            <table className="admin-hr-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email Address</th>
                                        <th>Role</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {hrList.length > 0 ? (
                                        hrList.map((hr) => (
                                            <tr key={hr.id}>
                                                <td>#{hr.id}</td>

                                                <td className="admin-hr-name">
                                                    {hr.name}
                                                </td>

                                                <td>{hr.email}</td>

                                                <td>
                                                    <span className="admin-hr-role">
                                                        {hr.role?.name || hr.role || "HR"}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="admin-hr-actions">
                                                        <button
                                                            className="admin-hr-edit-btn"
                                                            onClick={() => handleEdit(hr)}
                                                            title="Edit HR"
                                                            aria-label={`Edit ${hr.name}`}
                                                        >
                                                            <Pencil size={16} />
                                                        </button>

                                                        <button
                                                            className="admin-hr-delete-btn"
                                                            onClick={() => handleDelete(hr)}
                                                            title="Delete HR"
                                                            aria-label={`Delete ${hr.name}`}
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="admin-hr-empty"
                                            >
                                                No HR accounts found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

            </main>
        </div>
    );
}

export default ManageHR;
