
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Users,
    UserRound,
    Mail,
    Search,
    RefreshCw,
    UserCheck,
    Clock,
    Trophy,
    XCircle
} from "lucide-react";

import HRSidebar from "../../components/hr/HRSidebar";
import api from "../../services/api";
import "./HRApplicants.css";

function HRApplicants() {
    const { jobId } = useParams();
    const navigate = useNavigate();

    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    // Fetch Applicants
    const fetchApplicants = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                `/hr/jobs/${jobId}/applicants`
            );

            setApplicants(response.data);

        } catch (err) {
            console.error("Applicants error:", err);
            setError("Unable to load applicants. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplicants();
    }, [jobId]);

    // Update Application Status
    const handleStatusChange = async (applicationId, status) => {
        try {
            setUpdatingId(applicationId);
            setError("");

            const response = await api.put(
                `/hr/applications/${applicationId}/status`,
                { status }
            );

            setApplicants((previous) =>
                previous.map((applicant) =>
                    applicant.applicationId === applicationId
                        ? response.data
                        : applicant
                )
            );

        } catch (err) {
            console.error("Status update error:", err);
            setError("Unable to update application status.");
        } finally {
            setUpdatingId(null);
        }
    };

    // Filter Applicants
    const filteredApplicants = applicants.filter((applicant) => {
        const matchesSearch =
            `${applicant.studentName || ""} ${applicant.studentEmail || ""}`
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" ||
            applicant.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Application Statistics
    const stats = [
        {
            title: "Total Applicants",
            value: applicants.length,
            icon: Users,
            color: "blue"
        },
        {
            title: "Pending",
            value: applicants.filter(a => a.status === "APPLIED").length,
            icon: Clock,
            color: "orange"
        },
        {
            title: "Shortlisted",
            value: applicants.filter(a => a.status === "SHORTLISTED").length,
            icon: UserCheck,
            color: "purple"
        },
        {
            title: "Selected",
            value: applicants.filter(a => a.status === "SELECTED").length,
            icon: Trophy,
            color: "green"
        },
        {
            title: "Rejected",
            value: applicants.filter(a => a.status === "REJECTED").length,
            icon: XCircle,
            color: "red"
        }
    ];

    return (
        <div className="hr-layout">

            <HRSidebar />

            <main className="hr-main hr-applicants-page">

                {/* Page Header */}
                <header className="hr-applicants-header">

                    <div>
                        <span className="hr-applicants-label">
                            RECRUITMENT MANAGEMENT
                        </span>

                        <h1>Job Applicants</h1>

                        <p>
                            Review candidates and manage their application progress.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="hr-back-btn"
                        onClick={() => navigate("/hr/jobs")}
                    >
                        <ArrowLeft size={17} />
                        Back to Jobs
                    </button>

                </header>

                {/* Error Message */}
                {error && (
                    <div className="hr-error" role="alert">
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <>
                        {/* Statistics */}
                        <section className="hr-applicant-stats">

                            {stats.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        className="hr-applicant-stat-card"
                                        key={item.title}
                                    >
                                        <div className={`hr-applicant-stat-icon ${item.color}`}>
                                            <Icon size={21} />
                                        </div>

                                        <div>
                                            <h3>{item.value}</h3>
                                            <p>{item.title}</p>
                                        </div>
                                    </div>
                                );
                            })}

                        </section>

                        {/* Applicants Section */}
                        <section className="hr-applicants-section">

                            <div className="hr-applicants-heading">

                                <div>
                                    <h2>
                                        <Users size={21} />
                                        Candidate Applications
                                    </h2>

                                    <p>
                                        Review and manage candidates for this job.
                                    </p>
                                </div>

                                <span className="hr-applicants-count">
                                    {filteredApplicants.length} Candidates
                                </span>

                            </div>

                            {/* Search and Filter */}
                            <div className="hr-applicants-toolbar">

                                <div className="hr-applicants-search">
                                    <Search size={18} />

                                    <input
                                        type="text"
                                        placeholder="Search by candidate name or email..."
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                    />
                                </div>

                                <select
                                    className="hr-applicants-filter"
                                    value={statusFilter}
                                    onChange={(e) =>
                                        setStatusFilter(e.target.value)
                                    }
                                >
                                    <option value="ALL">All Statuses</option>
                                    <option value="APPLIED">Applied</option>
                                    <option value="SHORTLISTED">Shortlisted</option>
                                    <option value="SELECTED">Selected</option>
                                    <option value="REJECTED">Rejected</option>
                                </select>

                                <button
                                    type="button"
                                    className="hr-applicants-refresh"
                                    onClick={fetchApplicants}
                                    disabled={loading}
                                >
                                    <RefreshCw size={16} />
                                    Refresh
                                </button>

                            </div>

                            {/* Loading */}
                            {loading ? (

                                <div className="hr-loading">
                                    Loading applicants...
                                </div>

                            ) : applicants.length === 0 ? (

                                <div className="hr-empty-applicants">
                                    <Users size={42} />
                                    <h3>No Applicants Yet</h3>
                                    <p>
                                        Students who apply for this job will
                                        appear here.
                                    </p>
                                </div>

                            ) : filteredApplicants.length === 0 ? (

                                <div className="hr-empty-applicants">
                                    <Search size={38} />
                                    <h3>No Matching Candidates</h3>
                                    <p>
                                        Try changing your search or status filter.
                                    </p>
                                </div>

                            ) : (

                                <div className="hr-applicants-grid">

                                    {filteredApplicants.map((applicant) => (

                                        <article
                                            className="hr-applicant-card"
                                            key={applicant.applicationId}
                                        >

                                            <div className="hr-applicant-info">

                                                <div className="hr-applicant-avatar">
                                                    {applicant.studentName
                                                        ?.charAt(0)
                                                        ?.toUpperCase() || <UserRound size={23} />}
                                                </div>

                                                <div className="hr-applicant-details">
                                                    <h3>
                                                        {applicant.studentName}
                                                    </h3>

                                                    <p>
                                                        <Mail size={15} />
                                                        {applicant.studentEmail}
                                                    </p>
                                                </div>

                                            </div>

                                            <div className="hr-applicant-status">

                                                <label>
                                                    Application Status
                                                </label>

                                                <select
                                                    className={`hr-status-select ${applicant.status?.toLowerCase()}`}
                                                    value={applicant.status}
                                                    disabled={
                                                        updatingId === applicant.applicationId
                                                    }
                                                    onChange={(e) =>
                                                        handleStatusChange(
                                                            applicant.applicationId,
                                                            e.target.value
                                                        )
                                                    }
                                                >
                                                    <option value="APPLIED">
                                                        Applied
                                                    </option>

                                                    <option value="SHORTLISTED">
                                                        Shortlisted
                                                    </option>

                                                    <option value="SELECTED">
                                                        Selected
                                                    </option>

                                                    <option value="REJECTED">
                                                        Rejected
                                                    </option>
                                                </select>

                                                {updatingId === applicant.applicationId && (
                                                    <small>Updating status...</small>
                                                )}

                                            </div>

                                        </article>

                                    ))}

                                </div>

                            )}

                        </section>
                    </>
                )}

            </main>

        </div>
    );
}

export default HRApplicants;
