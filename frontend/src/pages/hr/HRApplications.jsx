
import { useEffect, useState } from "react";
import {
    Users,
    UserRound,
    Mail,
    Search,
    RefreshCw,
    UserCheck,
    Clock,
    Trophy,
    XCircle,
    BriefcaseBusiness,
    CalendarDays
} from "lucide-react";

import HRSidebar from "../../components/hr/HRSidebar";
import api from "../../services/api";
import "./HRApplications.css";

function HRApplications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    // Fetch all HR applications
    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/hr/applications");
            setApplications(response.data);

        } catch (err) {
            console.error("Applications error:", err);
            setError("Unable to load applications. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    // Update application status
    const handleStatusChange = async (applicationId, status) => {
        try {
            setUpdatingId(applicationId);
            setError("");

            const response = await api.put(
                `/hr/applications/${applicationId}/status`,
                { status }
            );

            setApplications(previous =>
                previous.map(application =>
                    application.applicationId === applicationId
                        ? { ...application, status: response.data.status || status }
                        : application
                )
            );

        } catch (err) {
            console.error("Status update error:", err);
            setError("Unable to update application status.");
        } finally {
            setUpdatingId(null);
        }
    };

    // Search and status filtering
    const filteredApplications = applications.filter(application => {
        const searchValue = `
            ${application.studentName || ""}
            ${application.studentEmail || ""}
            ${application.jobTitle || ""}
            ${application.company || ""}
        `.toLowerCase();

        const matchesSearch = searchValue.includes(
            searchTerm.toLowerCase()
        );

        const matchesStatus =
            statusFilter === "ALL" ||
            application.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Statistics
    const stats = [
        {
            title: "Total Applications",
            value: applications.length,
            icon: Users,
            color: "blue"
        },
        {
            title: "Pending",
            value: applications.filter(a => a.status === "APPLIED").length,
            icon: Clock,
            color: "orange"
        },
        {
            title: "Shortlisted",
            value: applications.filter(a => a.status === "SHORTLISTED").length,
            icon: UserCheck,
            color: "purple"
        },
        {
            title: "Selected",
            value: applications.filter(a => a.status === "SELECTED").length,
            icon: Trophy,
            color: "green"
        },
        {
            title: "Rejected",
            value: applications.filter(a => a.status === "REJECTED").length,
            icon: XCircle,
            color: "red"
        }
    ];

    // Format application date
    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="hr-layout">

            <HRSidebar />

            <main className="hr-main hr-applications-page">

                {/* Page Header */}
                <header className="hr-applications-header">
                    <div>
                        <span className="hr-applications-label">
                            RECRUITMENT MANAGEMENT
                        </span>

                        <h1>All Applications</h1>

                        <p>
                            Track candidates and manage applications
                            across all your job postings.
                        </p>
                    </div>
                </header>

                {/* Error */}
                {error && (
                    <div className="hr-error" role="alert">
                        {error}
                    </div>
                )}

                {/* Statistics */}
                {!loading && (
                    <section className="hr-applications-stats">
                        {stats.map(item => {
                            const Icon = item.icon;

                            return (
                                <div
                                    className="hr-applications-stat-card"
                                    key={item.title}
                                >
                                    <div className={`hr-applications-stat-icon ${item.color}`}>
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
                )}

                {/* Applications Section */}
                <section className="hr-applications-section">

                    <div className="hr-applications-heading">
                        <div>
                            <h2>
                                <Users size={21} />
                                Candidate Applications
                            </h2>

                            <p>
                                View and manage applications received
                                for all your jobs.
                            </p>
                        </div>

                        <span className="hr-applications-count">
                            {filteredApplications.length} Applications
                        </span>
                    </div>

                    {/* Search and Filter */}
                    <div className="hr-applications-toolbar">

                        <div className="hr-applications-search">
                            <Search size={18} />

                            <input
                                type="text"
                                placeholder="Search candidate, job or company..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <select
                            className="hr-applications-filter"
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                        >
                            <option value="ALL">All Statuses</option>
                            <option value="APPLIED">Applied</option>
                            <option value="SHORTLISTED">Shortlisted</option>
                            <option value="SELECTED">Selected</option>
                            <option value="REJECTED">Rejected</option>
                        </select>

                        <button
                            type="button"
                            className="hr-applications-refresh"
                            onClick={fetchApplications}
                            disabled={loading}
                        >
                            <RefreshCw size={16} />
                            Refresh
                        </button>

                    </div>

                    {/* Loading */}
                    {loading ? (

                        <div className="hr-loading">
                            Loading applications...
                        </div>

                    ) : applications.length === 0 ? (

                        <div className="hr-empty-applications">
                            <Users size={42} />
                            <h3>No Applications Yet</h3>
                            <p>
                                Applications received for your jobs
                                will appear here.
                            </p>
                        </div>

                    ) : filteredApplications.length === 0 ? (

                        <div className="hr-empty-applications">
                            <Search size={38} />
                            <h3>No Matching Applications</h3>
                            <p>
                                Try changing your search or status filter.
                            </p>
                        </div>

                    ) : (

                        <div className="hr-applications-grid">

                            {filteredApplications.map(application => (

                                <article
                                    className="hr-application-card"
                                    key={application.applicationId}
                                >

                                    {/* Candidate Information */}
                                    <div className="hr-application-candidate">

                                        <div className="hr-application-avatar">
                                            {application.studentName
                                                ?.charAt(0)
                                                ?.toUpperCase() ||
                                                <UserRound size={23} />}
                                        </div>

                                        <div className="hr-application-details">
                                            <h3>{application.studentName}</h3>

                                            <p>
                                                <Mail size={15} />
                                                {application.studentEmail}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Job Information */}
                                    <div className="hr-application-job">

                                        <h4>
                                            <BriefcaseBusiness size={16} />
                                            {application.jobTitle}
                                        </h4>

                                        <p>{application.company}</p>

                                        <span>
                                            <CalendarDays size={14} />
                                            Applied: {formatDate(application.createdAt)}
                                        </span>

                                    </div>

                                    {/* Application Status */}
                                    <div className="hr-application-status">

                                        <label>Application Status</label>

                                        <select
                                            className={`hr-status-select ${application.status?.toLowerCase()}`}
                                            value={application.status}
                                            disabled={
                                                updatingId === application.applicationId
                                            }
                                            onChange={e =>
                                                handleStatusChange(
                                                    application.applicationId,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="APPLIED">Applied</option>
                                            <option value="SHORTLISTED">Shortlisted</option>
                                            <option value="SELECTED">Selected</option>
                                            <option value="REJECTED">Rejected</option>
                                        </select>

                                        {updatingId === application.applicationId && (
                                            <small>Updating status...</small>
                                        )}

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

export default HRApplications;
