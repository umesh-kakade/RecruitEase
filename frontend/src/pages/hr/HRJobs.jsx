
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Plus,
    BriefcaseBusiness,
    MapPin,
    Building2,
    Pencil,
    Trash2,
    X,
    Users,
    Search,
    RefreshCw
} from "lucide-react";

import HRSidebar from "../../components/hr/HRSidebar";
import api from "../../services/api";
import "./HRJobs.css";

function HRJobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [editingJobId, setEditingJobId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const initialFormData = {
        title: "",
        company: "",
        location: "",
        description: ""
    };

    const [formData, setFormData] = useState(initialFormData);

    // Fetch HR Jobs
    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/hr/jobs");
            setJobs(response.data);

        } catch (err) {
            console.error("Jobs error:", err);
            setError("Unable to load jobs. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    // Handle Input Changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Reset Form
    const resetForm = () => {
        setFormData(initialFormData);
        setEditingJobId(null);
        setShowForm(false);
    };

    // Open Create Form
    const handleAddJob = () => {
        if (showForm) {
            resetForm();
        } else {
            setFormData(initialFormData);
            setEditingJobId(null);
            setShowForm(true);
            setError("");
        }
    };

    // Edit Job
    const handleEdit = (job) => {
        setFormData({
            title: job.title || "",
            company: job.company || "",
            location: job.location || "",
            description: job.description || ""
        });

        setEditingJobId(job.id);
        setShowForm(true);
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Create or Update Job
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");

            if (editingJobId !== null) {
                await api.put(
                    `/hr/jobs/${editingJobId}`,
                    formData
                );
            } else {
                await api.post("/hr/jobs", formData);
            }

            resetForm();
            await fetchJobs();

        } catch (err) {
            console.error("Save job error:", err);

            setError(
                editingJobId !== null
                    ? "Unable to update job. Please try again."
                    : "Unable to create job. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete Job
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmed) return;

        try {
            setError("");

            await api.delete(`/hr/jobs/${id}`);

            if (editingJobId === id) {
                resetForm();
            }

            await fetchJobs();

        } catch (err) {
            console.error("Delete job error:", err);
            setError("Unable to delete job. Please try again.");
        }
    };

    // View Applicants
    const handleViewApplicants = (jobId) => {
        navigate(`/hr/jobs/${jobId}/applicants`);
    };

    const filteredJobs = jobs.filter((job) =>
        `${job.title} ${job.company} ${job.location}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    return (
        <div className="hr-layout">

            <HRSidebar />

            <main className="hr-main hr-jobs-page">

                {/* Page Header */}
                <header className="hr-header hr-jobs-header">

                    <div>
                        <span className="hr-page-label">
                            HR MANAGEMENT
                        </span>

                        <h1>Manage Jobs</h1>

                        <p>
                            Create, manage and track your job postings.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="hr-add-job-btn"
                        onClick={handleAddJob}
                    >
                        {showForm ? (
                            <X size={19} />
                        ) : (
                            <Plus size={19} />
                        )}

                        {showForm ? "Close Form" : "Add New Job"}
                    </button>

                </header>

                {/* Error Message */}
                {error && (
                    <div className="hr-error" role="alert">
                        {error}
                    </div>
                )}

                {/* Create / Edit Job Form */}
                {showForm && (
                    <section className="hr-job-form-card">

                        <div className="hr-form-heading">

                            <div className="hr-form-icon">
                                <BriefcaseBusiness size={22} />
                            </div>

                            <div>
                                <h2>
                                    {editingJobId !== null
                                        ? "Edit Job Posting"
                                        : "Create New Job"}
                                </h2>

                                <p>
                                    Fill in the details below to manage
                                    your job posting.
                                </p>
                            </div>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="hr-form-grid">

                                <div className="hr-form-group">
                                    <label htmlFor="job-title">
                                        Job Title
                                    </label>

                                    <input
                                        id="job-title"
                                        type="text"
                                        name="title"
                                        placeholder="e.g. Java Developer"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="hr-form-group">
                                    <label htmlFor="job-company">
                                        Company Name
                                    </label>

                                    <input
                                        id="job-company"
                                        type="text"
                                        name="company"
                                        placeholder="Enter company name"
                                        value={formData.company}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="hr-form-group">
                                    <label htmlFor="job-location">
                                        Job Location
                                    </label>

                                    <input
                                        id="job-location"
                                        type="text"
                                        name="location"
                                        placeholder="e.g. Pune, Maharashtra"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <div className="hr-form-group hr-description-group">
                                <label htmlFor="job-description">
                                    Job Description
                                </label>

                                <textarea
                                    id="job-description"
                                    name="description"
                                    placeholder="Describe the job responsibilities, skills and requirements..."
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="5"
                                    required
                                />
                            </div>

                            <div className="hr-form-actions">

                                <button
                                    type="submit"
                                    className="hr-submit-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingJobId !== null
                                            ? "Update Job"
                                            : "Publish Job"}
                                </button>

                                <button
                                    type="button"
                                    className="hr-cancel-btn"
                                    onClick={resetForm}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </section>
                )}

                {/* Job Listings */}
                <section className="hr-jobs-section">

                    <div className="hr-jobs-section-header">

                        <div className="hr-jobs-toolbar">
                            <div className="hr-jobs-search">
                                <Search size={18} />
                                <input
                                    type="text"
                                    placeholder="Search by job title, company or location..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>

                            <button
                                type="button"
                                className="hr-jobs-refresh-btn"
                                onClick={fetchJobs}
                                disabled={loading}
                            >
                                <RefreshCw size={16} />
                                Refresh
                            </button>
                        </div>

                        <div>
                            <h2>My Job Postings</h2>
                            <p>
                                Manage your published opportunities.
                            </p>
                        </div>

                        <span className="hr-jobs-count">
                            {jobs.length} {jobs.length === 1 ? "Job" : "Jobs"}
                        </span>

                    </div>

                    {loading ? (

                        <div className="hr-loading">
                            <div className="hr-spinner"></div>
                            <p>Loading your job postings...</p>
                        </div>

                    ) : filteredJobs.length === 0 ? (

                        <div className="hr-empty-jobs">

                            <div className="hr-empty-icon">
                                <BriefcaseBusiness size={34} />
                            </div>

                            <h3>No Jobs Posted Yet</h3>

                            <p>
                                Start building your recruitment pipeline
                                by creating your first job posting.
                            </p>

                            <button
                                type="button"
                                className="hr-empty-add-btn"
                                onClick={handleAddJob}
                            >
                                <Plus size={17} />
                                Create Your First Job
                            </button>

                        </div>

                    ) : (

                        <div className="hr-jobs-grid">

                            {filteredJobs.map((job) => (

                                <article
                                    className="hr-job-card"
                                    key={job.id}
                                >

                                    <div className="hr-job-card-top">

                                        <div className="hr-job-icon">
                                            <BriefcaseBusiness size={23} />
                                        </div>

                                        <span className="hr-job-badge">
                                            Job Posting
                                        </span>

                                    </div>

                                    <h3>{job.title}</h3>

                                    <div className="hr-job-meta">

                                        <p>
                                            <Building2 size={17} />
                                            <span>{job.company}</span>
                                        </p>

                                        <p>
                                            <MapPin size={17} />
                                            <span>{job.location}</span>
                                        </p>

                                    </div>

                                    <div className="hr-job-description">
                                        {job.description}
                                    </div>

                                    {/* Job Actions */}
                                    <div className="hr-job-actions">

                                        <button
                                            type="button"
                                            className="hr-applicants-btn"
                                            onClick={() =>
                                                handleViewApplicants(job.id)
                                            }
                                        >
                                            <Users size={16} />
                                            Applicants
                                        </button>

                                        <div className="hr-secondary-actions">

                                            <button
                                                type="button"
                                                className="hr-edit-btn"
                                                onClick={() => handleEdit(job)}
                                                title="Edit Job"
                                                aria-label={`Edit ${job.title}`}
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                type="button"
                                                className="hr-delete-btn"
                                                onClick={() =>
                                                    handleDelete(job.id)
                                                }
                                                title="Delete Job"
                                                aria-label={`Delete ${job.title}`}
                                            >
                                                <Trash2 size={16} />
                                            </button>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>
                    )}

                </section>

            </main>

        </div>
    );
}

export default HRJobs;
