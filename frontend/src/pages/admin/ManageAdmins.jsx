
import { useEffect, useState } from "react";
import {
    ShieldCheck,
    UserPlus,
    RefreshCw,
    Pencil,
    Trash2,
    X,
    Users,
    Mail,
    Lock,
    User,
    AlertCircle,
    CheckCircle
} from "lucide-react";

import api from "../../services/api";
import AdminSidebar from "../../components/admin/AdminSidebar";

import "./ManageAdmins.css";

const ManageAdmins = () => {

    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch Admins
    const fetchAdmins = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/admin/admins");
            setAdmins(response.data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load Admin accounts."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmins();
    }, []);

    // Handle Input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Open Add Form
    const handleAdd = () => {
        setEditingId(null);

        setFormData({
            name: "",
            email: "",
            password: ""
        });

        setError("");
        setSuccess("");
        setShowForm(true);
    };

    // Open Edit Form
    const handleEdit = (admin) => {
        setEditingId(admin.id);

        setFormData({
            name: admin.name,
            email: admin.email,
            password: ""
        });

        setError("");
        setSuccess("");
        setShowForm(true);
    };

    // Submit Form
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setError("");
            setSuccess("");

            if (editingId) {

                await api.put(`/admin/admins/${editingId}`, {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                });

                setSuccess("Admin updated successfully!");

            } else {

                await api.post("/admin/admins", formData);

                setSuccess("New Admin created successfully!");
            }

            setShowForm(false);

            setFormData({
                name: "",
                email: "",
                password: ""
            });

            await fetchAdmins();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Something went wrong."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Delete Admin
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this Admin account?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            setSuccess("");

            await api.delete(`/admin/admins/${id}`);

            setSuccess("Admin deleted successfully!");

            await fetchAdmins();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Failed to delete Admin."
            );
        }
    };

    return (
        <div className="admin-page-layout">

            <AdminSidebar />

            <main className="manage-admins-page">

                {/* Header */}
                <div className="manage-admins-header">

                    <div>
                        <span className="manage-admins-label">
                            ADMINISTRATION
                        </span>

                        <h1>Manage Admins</h1>

                        <p>
                            Create and manage RecruitEase administrator accounts.
                        </p>
                    </div>

                    <div className="manage-admins-actions">

                        <button
                            className="admin-refresh-btn"
                            onClick={fetchAdmins}
                            disabled={loading}
                        >
                            <RefreshCw size={17} />
                            Refresh
                        </button>

                        <button
                            className="admin-add-btn"
                            onClick={handleAdd}
                        >
                            <UserPlus size={18} />
                            Add Admin
                        </button>

                    </div>

                </div>

                {/* Alerts */}
                {error && (
                    <div className="manage-admins-alert error">
                        <AlertCircle size={18} />
                        {error}
                        <button onClick={() => setError("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                {success && (
                    <div className="manage-admins-alert success">
                        <CheckCircle size={18} />
                        {success}
                        <button onClick={() => setSuccess("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                {/* Summary */}
                <div className="manage-admins-summary">

                    <div className="manage-admins-summary-icon">
                        <ShieldCheck size={25} />
                    </div>

                    <div>
                        <span>Total Administrators</span>
                        <h2>{admins.length}</h2>
                    </div>

                </div>

                {/* Add / Edit Form */}
                {showForm && (
                    <div className="manage-admins-form-card">

                        <div className="manage-admins-form-header">

                            <div>
                                <h2>
                                    {editingId
                                        ? "Edit Administrator"
                                        : "Create New Administrator"}
                                </h2>

                                <p>
                                    Enter the administrator account details.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="manage-admins-close"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="manage-admins-form-grid">

                                <div className="manage-admins-field">
                                    <label>Full Name</label>

                                    <div className="manage-admins-input">
                                        <User size={18} />

                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Enter full name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="manage-admins-field">
                                    <label>Email Address</label>

                                    <div className="manage-admins-input">
                                        <Mail size={18} />

                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Enter email address"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="manage-admins-field full-width">
                                    <label>
                                        {editingId
                                            ? "New Password (Optional)"
                                            : "Password"}
                                    </label>

                                    <div className="manage-admins-input">
                                        <Lock size={18} />

                                        <input
                                            type="password"
                                            name="password"
                                            placeholder={
                                                editingId
                                                    ? "Leave blank to keep current password"
                                                    : "Enter password"
                                            }
                                            value={formData.password}
                                            onChange={handleChange}
                                            required={!editingId}
                                            minLength={6}
                                        />
                                    </div>
                                </div>

                            </div>

                            <div className="manage-admins-form-actions">

                                <button
                                    type="button"
                                    className="admin-cancel-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="admin-save-btn"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Admin"
                                            : "Create Admin"}
                                </button>

                            </div>

                        </form>

                    </div>
                )}

                {/* Admin Table */}
                <div className="manage-admins-table-card">

                    <div className="manage-admins-table-header">

                        <div>
                            <h2>Administrator Accounts</h2>
                            <p>All registered system administrators</p>
                        </div>

                        <Users size={24} />

                    </div>

                    {loading ? (

                        <div className="manage-admins-loading">
                            <RefreshCw className="spin" size={25} />
                            <p>Loading administrators...</p>
                        </div>

                    ) : admins.length === 0 ? (

                        <div className="manage-admins-empty">
                            <ShieldCheck size={40} />
                            <h3>No Administrators Found</h3>
                            <p>Create your first administrator account.</p>
                        </div>

                    ) : (

                        <div className="manage-admins-table-wrapper">

                            <table className="manage-admins-table">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Administrator</th>
                                        <th>Email Address</th>
                                        <th>Role</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {admins.map((admin) => (

                                        <tr key={admin.id}>

                                            <td>#{admin.id}</td>

                                            <td>
                                                <div className="manage-admins-user">

                                                    <div className="manage-admins-avatar">
                                                        {admin.name?.charAt(0)?.toUpperCase()}
                                                    </div>

                                                    <strong>{admin.name}</strong>

                                                </div>
                                            </td>

                                            <td>{admin.email}</td>

                                            <td>
                                                <span className="manage-admins-role">
                                                    <ShieldCheck size={14} />
                                                    {admin.role}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="manage-admins-row-actions">

                                                    <button
                                                        className="manage-admins-edit"
                                                        title="Edit Admin"
                                                        onClick={() => handleEdit(admin)}
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        className="manage-admins-delete"
                                                        title="Delete Admin"
                                                        onClick={() => handleDelete(admin.id)}
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </main>

        </div>
    );
};

export default ManageAdmins;
