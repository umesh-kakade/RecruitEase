
import { useEffect, useState } from "react";

import { getJobs } from "../../services/adminService";
import api from "../../services/api";
import AdminSidebar from "../../components/admin/AdminSidebar";

import {
    BriefcaseBusiness,
    Building2,
    MapPin,
    RefreshCw,
    Pencil,
    Trash2,
    X
} from "lucide-react";

import "../../styles/Admin.css";
import "./ManageJobs.css";

function ManageJobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        description: ""
    });

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const response = await getJobs();
            setJobs(response.data);
            setError("");
        } catch (err) {
            setError("Unable to load job postings.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleEdit = (job) => {
        setFormData({
            title: job.title || "",
            company: typeof job.company === "string"
                ? job.company
                : job.company?.companyName || job.companyName || "",
            location: job.location || "",
            description: job.description || ""
        });

        setEditingId(job.id);
        setError("");
        setSuccess("");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setEditingId(null);
        setFormData({
            title: "",
            company: "",
            location: "",
            description: ""
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);
        setError("");
        setSuccess("");

        try {
            await api.put(`/admin/jobs/${editingId}`, formData);

            setSuccess("Job updated successfully!");
            resetForm();

            await fetchJobs();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update job posting."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (job) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${job.title}"?`
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await api.delete(`/admin/jobs/${job.id}`);

            setSuccess("Job deleted successfully!");

            if (editingId === job.id) {
                resetForm();
            }

            await fetchJobs();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete job. It may have associated student applications."
            );
        }
    };

    return (
        <div className="admin-page-layout">

            <AdminSidebar />

            <main className="admin-content admin-jobs-page">

                <div className="jobs-page-header">
                    <div>
                        <span className="jobs-breadcrumb">
                            Admin / Job Postings
                        </span>

                        <h1>Job Postings</h1>

                        <p>
                            View and manage all job postings on RecruitEase.
                        </p>
                    </div>

                    <button
                        className="jobs-refresh-btn"
                        onClick={fetchJobs}
                        disabled={loading}
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "jobs-spin" : ""}
                        />
                        {loading ? "Loading..." : "Refresh Jobs"}
                    </button>
                </div>

                <div className="jobs-summary-card">
                    <div className="jobs-summary-icon">
                        <BriefcaseBusiness size={25} />
                    </div>

                    <div>
                        <span>Total Job Postings</span>
                        <h2>{jobs.length}</h2>
                    </div>
                </div>

                {error && (
                    <div className="jobs-error-alert">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="jobs-success-alert">
                        {success}
                    </div>
                )}

                {editingId !== null && (
                    <div className="jobs-edit-card">

                        <div className="jobs-edit-heading">
                            <div>
                                <h2>Edit Job Posting</h2>
                                <p>Update the selected job details.</p>
                            </div>

                            <button
                                type="button"
                                className="jobs-cancel-icon"
                                onClick={resetForm}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="jobs-form-grid">

                                <div className="jobs-form-group">
                                    <label>Job Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="jobs-form-group">
                                    <label>Company</label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="jobs-form-group">
                                    <label>Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="jobs-form-group jobs-description-group">
                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                    />
                                </div>

                            </div>

                            <div className="jobs-form-actions">
                                <button
                                    type="button"
                                    className="jobs-cancel-btn"
                                    onClick={resetForm}
                                    disabled={submitting}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="jobs-update-btn"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? "Updating..."
                                        : "Update Job"}
                                </button>
                            </div>

                        </form>
                    </div>
                )}

                <div className="jobs-table-card">

                    <div className="jobs-section-heading">
                        <div>
                            <h2>All Job Postings</h2>
                            <p>
                                Monitor and manage jobs published by HR.
                            </p>
                        </div>

                        <span className="jobs-count">
                            {jobs.length} Jobs
                        </span>
                    </div>

                    {loading ? (
                        <div className="jobs-loading">
                            <RefreshCw
                                size={23}
                                className="jobs-spin"
                            />
                            <p>Loading job postings...</p>
                        </div>
                    ) : (
                        <div className="jobs-table-wrapper">

                            <table className="jobs-table">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Job Details</th>
                                        <th>Company</th>
                                        <th>Location</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {jobs.length > 0 ? (
                                        jobs.map((job) => (
                                            <tr key={job.id}>

                                                <td>
                                                    <span className="jobs-id">
                                                        #{job.id}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="jobs-title-cell">
                                                        <div className="jobs-table-icon">
                                                            <BriefcaseBusiness size={18} />
                                                        </div>

                                                        <strong>
                                                            {job.title || "-"}
                                                        </strong>
                                                    </div>
                                                </td>

                                                <td>
                                                    <span className="jobs-company-cell">
                                                        <Building2 size={16} />
                                                        {typeof job.company === "string"
                                                            ? job.company
                                                            : job.company?.companyName ||
                                                              job.companyName ||
                                                              "-"}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className="jobs-location-cell">
                                                        <MapPin size={15} />
                                                        {job.location || "-"}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className="jobs-status-badge">
                                                        {job.status || "Not specified"}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="jobs-actions">

                                                        <button
                                                            type="button"
                                                            className="jobs-edit-btn"
                                                            title="Edit Job"
                                                            onClick={() => handleEdit(job)}
                                                        >
                                                            <Pencil size={16} />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="jobs-delete-btn"
                                                            title="Delete Job"
                                                            onClick={() => handleDelete(job)}
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="jobs-empty">
                                                <BriefcaseBusiness size={36} />

                                                <strong>
                                                    No job postings found
                                                </strong>

                                                <span>
                                                    Job postings will appear here when HR adds them.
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

export default ManageJobs;
