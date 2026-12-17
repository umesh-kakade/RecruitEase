
import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

import {
    BriefcaseBusiness,
    MapPin,
    Building2,
    RefreshCw,
    Clock3,
    CheckCircle2,
    XCircle,
    FileText,
    ArrowUpRight,
    Search
} from "lucide-react";

import "./StudentApplications.css";
import StudentSidebar from "./StudentSidebar";

const StudentApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeFilter, setActiveFilter] = useState("ALL");
    const [searchTerm, setSearchTerm] = useState("");

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/student/applications");
            setApplications(response.data);
        } catch (err) {
            console.error("Applications error:", err);
            setError("Failed to load applications. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const getStatusClass = (status) => {
        switch (status) {
            case "APPLIED":
                return "applied";
            case "SHORTLISTED":
                return "shortlisted";
            case "REJECTED":
                return "rejected";
            case "SELECTED":
                return "selected";
            default:
                return "unknown";
        }
    };

    const statusCounts = useMemo(() => ({
        total: applications.length,
        applied: applications.filter((app) => app.status === "APPLIED").length,
        shortlisted: applications.filter((app) => app.status === "SHORTLISTED").length,
        selected: applications.filter((app) => app.status === "SELECTED").length,
    }), [applications]);

    const filteredApplications = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return applications.filter((application) => {
            const matchesStatus =
                activeFilter === "ALL" || application.status === activeFilter;

            const matchesSearch = !query || [
                application.jobTitle,
                application.company,
                application.location,
                application.status
            ].some((value) => value?.toLowerCase().includes(query));

            return matchesStatus && matchesSearch;
        });
    }, [applications, activeFilter, searchTerm]);

    return (
        <div className="student-page-layout">
            <StudentSidebar />

            <main className="student-page-main applications-page-main">
                <div className="student-applications">

                    {/* Page Header */}
                    <section className="applications-hero">
                        <div className="applications-hero-content">
                            <span className="applications-eyebrow">
                                <FileText size={15} />
                                YOUR CAREER JOURNEY
                            </span>

                            <h1>My Applications</h1>

                            <p>
                                Stay updated on your applications and follow
                                every step toward your next opportunity.
                            </p>
                        </div>

                        <div className="applications-hero-icon">
                            <BriefcaseBusiness size={85} strokeWidth={1} />
                        </div>
                    </section>

                    {/* Statistics */}
                    <section className="application-stats-grid">
                        <div className="application-stat-card total-stat">
                            <div className="application-stat-icon">
                                <BriefcaseBusiness size={22} />
                            </div>
                            <div>
                                <span>Total Applications</span>
                                <strong>{statusCounts.total}</strong>
                            </div>
                        </div>

                        <div className="application-stat-card applied-stat">
                            <div className="application-stat-icon">
                                <Clock3 size={22} />
                            </div>
                            <div>
                                <span>Applied</span>
                                <strong>{statusCounts.applied}</strong>
                            </div>
                        </div>

                        <div className="application-stat-card shortlisted-stat">
                            <div className="application-stat-icon">
                                <FileText size={22} />
                            </div>
                            <div>
                                <span>Shortlisted</span>
                                <strong>{statusCounts.shortlisted}</strong>
                            </div>
                        </div>

                        <div className="application-stat-card selected-stat">
                            <div className="application-stat-icon">
                                <CheckCircle2 size={22} />
                            </div>
                            <div>
                                <span>Selected</span>
                                <strong>{statusCounts.selected}</strong>
                            </div>
                        </div>
                    </section>

                    {/* Applications List */}
                    <section className="applications-content">

                        <div className="applications-section-header">
                            <div>
                                <span className="applications-section-label">
                                    APPLICATION TRACKER
                                </span>
                                <h2>Track your progress</h2>
                                <p>
                                    Review the current status of your job applications.
                                </p>
                            </div>

                            <button
                                className="applications-refresh-btn"
                                onClick={fetchApplications}
                                disabled={loading}
                            >
                                <RefreshCw
                                    size={16}
                                    className={loading ? "refresh-spinning" : ""}
                                />
                                Refresh
                            </button>
                        </div>

                        {!loading && !error && applications.length > 0 && (
                            <div className="applications-toolbar">
                                <div className="applications-search">
                                    <Search size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search job, company, or location..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>

                                <div className="application-filters">
                                    {["ALL", "APPLIED", "SHORTLISTED", "SELECTED", "REJECTED"].map((status) => (
                                        <button
                                            key={status}
                                            className={`application-filter-btn ${
                                                activeFilter === status ? "active" : ""
                                            }`}
                                            onClick={() => setActiveFilter(status)}
                                        >
                                            {status === "ALL"
                                                ? "All"
                                                : status.charAt(0) + status.slice(1).toLowerCase()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {loading ? (
                            <div className="applications-state">
                                <div className="applications-loader"></div>
                                <h3>Loading your applications</h3>
                                <p>Please wait while we retrieve your application details.</p>
                            </div>
                        ) : error ? (
                            <div className="applications-state applications-error">
                                <XCircle size={38} />
                                <h3>Unable to load applications</h3>
                                <p>{error}</p>
                                <button onClick={fetchApplications}>
                                    Try Again
                                </button>
                            </div>
                        ) : applications.length === 0 ? (
                            <div className="applications-state">
                                <BriefcaseBusiness size={42} />
                                <h3>No applications yet</h3>
                                <p>
                                    You haven't applied for any jobs yet.
                                    Your applications will appear here.
                                </p>
                            </div>
                        ) : filteredApplications.length === 0 ? (
                            <div className="applications-state">
                                <Search size={38} />
                                <h3>No matching applications</h3>
                                <p>
                                    Try another search or change the selected status filter.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchTerm("");
                                        setActiveFilter("ALL");
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            <div className="application-list">
                                {filteredApplications.map((application) => (
                                    <article
                                        className="application-card"
                                        key={application.id}
                                    >
                                        <div className="application-card-main">
                                            <div className="application-company-icon">
                                                <Building2 size={24} />
                                            </div>

                                            <div className="application-info">
                                                <h3>{application.jobTitle || "Job Title"}</h3>

                                                <div className="application-details">
                                                    <span>
                                                        <Building2 size={15} />
                                                        {application.company || "Company"}
                                                    </span>

                                                    <span>
                                                        <MapPin size={15} />
                                                        {application.location || "Location not specified"}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="application-card-footer">
                                            <span className="application-id">
                                                <FileText size={15} />
                                                Application #{application.id}
                                            </span>

                                            <span
                                                className={`application-status ${getStatusClass(application.status)}`}
                                            >
                                                {application.status || "UNKNOWN"}
                                            </span>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}

                    </section>
                </div>
            </main>
        </div>
    );
};

export default StudentApplications;
