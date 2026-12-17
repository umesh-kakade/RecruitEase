
import { useEffect, useState } from "react";

import {
    getCompanies,
    addCompany,
    updateCompany,
    deleteCompany
} from "../../services/adminService";

import AdminSidebar from "../../components/admin/AdminSidebar";

import {
    Building2,
    Plus,
    RefreshCw,
    Pencil,
    Trash2,
    Globe,
    MapPin
} from "lucide-react";

import "../../styles/Admin.css";
import "./ManageCompanies.css";

const emptyForm = {
    companyName: "",
    location: "",
    website: "",
    description: ""
};

function ManageCompanies() {
    const [companies, setCompanies] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState(emptyForm);

    const fetchCompanies = async () => {
        try {
            setLoading(true);

            const response = await getCompanies();
            setCompanies(response.data);
            setError("");

        } catch (err) {
            setError("Unable to load companies.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCompanies();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setFormData(emptyForm);
        setEditingId(null);
        setShowForm(false);
    };

    const handleEdit = (company) => {
        setFormData({
            companyName: company.companyName || "",
            location: company.location || "",
            website: company.website || "",
            description: company.description || ""
        });

        setEditingId(company.id);
        setShowForm(true);
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);
        setError("");
        setSuccess("");

        try {
            if (editingId !== null) {
                await updateCompany(editingId, formData);
                setSuccess("Company updated successfully!");
            } else {
                await addCompany(formData);
                setSuccess("Company added successfully!");
            }

            resetForm();
            await fetchCompanies();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to save company details."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this company?"
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await deleteCompany(id);

            setSuccess("Company deleted successfully!");

            if (editingId === id) {
                resetForm();
            }

            await fetchCompanies();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete company."
            );
        }
    };

    return (
        <div className="admin-page-layout">

            <AdminSidebar />

            <main className="admin-content companies-page">

                {/* Page Header */}
                <div className="companies-header">

                    <div>
                        <span className="companies-breadcrumb">
                            Admin / Companies
                        </span>

                        <h1>Manage Companies</h1>

                        <p>
                            Add, edit and manage registered companies
                            on RecruitEase.
                        </p>
                    </div>

                    <div className="companies-header-actions">

                        <button
                            className="companies-refresh-btn"
                            onClick={fetchCompanies}
                            disabled={loading}
                        >
                            <RefreshCw size={17} />
                            Refresh
                        </button>

                        <button
                            className="companies-add-btn"
                            onClick={() => {
                                if (showForm) {
                                    resetForm();
                                } else {
                                    setFormData(emptyForm);
                                    setEditingId(null);
                                    setError("");
                                    setSuccess("");
                                    setShowForm(true);
                                }
                            }}
                        >
                            <Plus size={18} />
                            {showForm ? "Cancel" : "Add Company"}
                        </button>

                    </div>

                </div>

                {/* Summary Card */}
                <div className="companies-summary-card">

                    <div className="companies-summary-icon">
                        <Building2 size={25} />
                    </div>

                    <div>
                        <span>Total Companies</span>
                        <h2>{companies.length}</h2>
                    </div>

                </div>

                {/* Alerts */}
                {error && (
                    <div className="companies-alert companies-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="companies-alert companies-success">
                        {success}
                    </div>
                )}

                {/* Add / Edit Form */}
                {showForm && (
                    <div className="companies-form-card">

                        <div className="companies-section-heading">
                            <div>
                                <h2>
                                    {editingId !== null
                                        ? "Edit Company"
                                        : "Add New Company"}
                                </h2>

                                <p>
                                    Enter the company information below.
                                </p>
                            </div>
                        </div>

                        <form
                            className="companies-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="companies-form-grid">

                                <div className="companies-field">
                                    <label>Company Name *</label>

                                    <input
                                        type="text"
                                        name="companyName"
                                        placeholder="Enter company name"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="companies-field">
                                    <label>Company Location *</label>

                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="Enter company location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="companies-field companies-full-width">
                                    <label>Company Website</label>

                                    <input
                                        type="url"
                                        name="website"
                                        placeholder="https://example.com"
                                        value={formData.website}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="companies-field companies-full-width">
                                    <label>Company Description</label>

                                    <textarea
                                        name="description"
                                        placeholder="Write a short company description..."
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                    />
                                </div>

                            </div>

                            <div className="companies-form-actions">

                                <button
                                    type="submit"
                                    className="companies-add-btn"
                                    disabled={submitting}
                                >
                                    <Plus size={17} />
                                    {submitting
                                        ? "Saving..."
                                        : editingId !== null
                                            ? "Update Company"
                                            : "Save Company"}
                                </button>

                                <button
                                    type="button"
                                    className="companies-cancel-btn"
                                    onClick={resetForm}
                                    disabled={submitting}
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>
                )}

                {/* Companies Table */}
                <div className="companies-table-card">

                    <div className="companies-section-heading">
                        <div>
                            <h2>All Companies</h2>
                            <p>
                                Manage all companies registered on the platform.
                            </p>
                        </div>

                        <span className="companies-count">
                            {companies.length} Companies
                        </span>
                    </div>

                    {loading ? (
                        <div className="companies-loading">
                            <RefreshCw size={22} className="companies-spin" />
                            <p>Loading companies...</p>
                        </div>
                    ) : (
                        <div className="companies-table-wrapper">

                            <table className="companies-table">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Company</th>
                                        <th>Location</th>
                                        <th>Website</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {companies.length > 0 ? (
                                        companies.map((company) => (
                                            <tr key={company.id}>

                                                <td>
                                                    <span className="company-id">
                                                        #{company.id}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="company-name-cell">
                                                        <div className="company-table-icon">
                                                            <Building2 size={19} />
                                                        </div>

                                                        <strong>
                                                            {company.companyName}
                                                        </strong>
                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="company-location">
                                                        <MapPin size={15} />
                                                        {company.location}
                                                    </span>
                                                </td>

                                                <td>
                                                    {company.website ? (
                                                        <a
                                                            className="company-website"
                                                            href={company.website}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            <Globe size={15} />
                                                            Visit Website
                                                        </a>
                                                    ) : (
                                                        <span className="company-muted">
                                                            Not provided
                                                        </span>
                                                    )}
                                                </td>

                                                <td>
                                                    <span className="company-description">
                                                        {company.description || "-"}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="company-actions">

                                                        <button
                                                            className="company-edit-btn"
                                                            onClick={() =>
                                                                handleEdit(company)
                                                            }
                                                            title="Edit company"
                                                        >
                                                            <Pencil size={16} />
                                                        </button>

                                                        <button
                                                            className="company-delete-btn"
                                                            onClick={() =>
                                                                handleDelete(company.id)
                                                            }
                                                            title="Delete company"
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
                                                colSpan="6"
                                                className="companies-empty"
                                            >
                                                <Building2 size={35} />
                                                <strong>No companies found</strong>
                                                <span>
                                                    Add your first company to get started.
                                                </span>
                                            </td>
                                        </tr>
                                    )}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </main>

        </div>
    );
}

export default ManageCompanies;
