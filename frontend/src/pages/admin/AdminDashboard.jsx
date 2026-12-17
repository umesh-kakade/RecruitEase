
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Users,
    Building2,
    BriefcaseBusiness,
    ArrowUpRight,
    RefreshCw,
    LayoutDashboard,
    FileText,
    Clock,
    CheckCircle,
    XCircle,
    UserCheck
} from "lucide-react";

import {
    getDashboard,
    getRecentActivity
} from "../../services/adminService";

import AdminSidebar from "../../components/admin/AdminSidebar";
import "./AdminDashboard.css";

function AdminDashboard() {
    const [stats, setStats] = useState({
        totalHR: 0,
        totalCompanies: 0,
        totalJobs: 0,
        totalApplications: 0,
        pendingApplications: 0,
        shortlistedApplications: 0,
        selectedApplications: 0,
        rejectedApplications: 0
    });

    const [recentJobs, setRecentJobs] = useState([]);
    const [recentApplications, setRecentApplications] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const [dashboardResponse, activityResponse] =
                await Promise.all([
                    getDashboard(),
                    getRecentActivity()
                ]);

            const dashboardData = dashboardResponse.data;

            setStats({
                totalHR: dashboardData.totalHR ?? 0,
                totalCompanies: dashboardData.totalCompanies ?? 0,
                totalJobs: dashboardData.totalJobs ?? 0,
                totalApplications: dashboardData.totalApplications ?? 0,
                pendingApplications: dashboardData.pendingApplications ?? 0,
                shortlistedApplications:
                    dashboardData.shortlistedApplications ?? 0,
                selectedApplications:
                    dashboardData.selectedApplications ?? 0,
                rejectedApplications:
                    dashboardData.rejectedApplications ?? 0
            });

            setRecentJobs(activityResponse.recentJobs ?? []);
            setRecentApplications(
                activityResponse.recentApplications ?? []
            );

        } catch (err) {
            console.error("Dashboard error:", err);
            setError("Unable to load dashboard information.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const dashboardCards = [
        {
            title: "Total HR",
            value: stats.totalHR,
            description: "HR accounts registered",
            icon: Users,
            color: "blue",
            link: "/admin/hr"
        },
        {
            title: "Total Companies",
            value: stats.totalCompanies,
            description: "Companies registered",
            icon: Building2,
            color: "purple",
            link: "/admin/companies"
        },
        {
            title: "Total Jobs",
            value: stats.totalJobs,
            description: "Job postings created",
            icon: BriefcaseBusiness,
            color: "orange",
            link: "/admin/jobs"
        },
        {
            title: "Total Applications",
            value: stats.totalApplications,
            description: "Applications received",
            icon: FileText,
            color: "blue",
            link: "/admin/jobs"
        }
    ];

    const applicationCards = [
        {
            title: "Pending",
            value: stats.pendingApplications,
            icon: Clock,
            color: "orange"
        },
        {
            title: "Shortlisted",
            value: stats.shortlistedApplications,
            icon: UserCheck,
            color: "purple"
        },
        {
            title: "Selected",
            value: stats.selectedApplications,
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "Rejected",
            value: stats.rejectedApplications,
            icon: XCircle,
            color: "red"
        }
    ];

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <div className="admin-page-layout">
            <AdminSidebar />

            <main className="admin-dashboard">

                <div className="dashboard-header">
                    <div>
                        <div className="dashboard-breadcrumb">
                            <LayoutDashboard size={16} />
                            <span>Admin</span>
                            <span>/</span>
                            <span>Dashboard</span>
                        </div>

                        <h1>Dashboard Overview</h1>
                        <p>
                            Welcome back! Here's what's happening
                            with your RecruitEase platform.
                        </p>
                    </div>

                    <button
                        className="refresh-btn"
                        onClick={fetchDashboard}
                        disabled={loading}
                    >
                        <RefreshCw size={16} />
                        {loading ? "Loading..." : "Refresh"}
                    </button>
                </div>

                {error && (
                    <div className="dashboard-error">
                        {error}
                        <button onClick={fetchDashboard}>
                            Try again
                        </button>
                    </div>
                )}

                {/* Platform Statistics */}

                <div className="dashboard-section-heading">
                    <div>
                        <h2>Platform Statistics</h2>
                        <p>Overview of your recruitment platform</p>
                    </div>
                </div>

                <div className="dashboard-cards">
                    {dashboardCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div className="dashboard-card" key={card.title}>
                                <div className="card-top">
                                    <div className={`card-icon ${card.color}`}>
                                        <Icon size={23} />
                                    </div>

                                    <span className="card-label">
                                        {card.title}
                                    </span>
                                </div>

                                <div className="card-value">
                                    {loading ? "..." : card.value}
                                </div>

                                <div className="card-bottom">
                                    <span>{card.description}</span>

                                    <Link
                                        to={card.link}
                                        className="card-link"
                                        aria-label={`View ${card.title}`}
                                    >
                                        <ArrowUpRight size={19} />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Application Statistics */}

                <div className="dashboard-section-heading">
                    <div>
                        <h2>Application Statistics</h2>
                        <p>Track student application progress</p>
                    </div>
                </div>

                <div className="dashboard-cards application-cards">
                    {applicationCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div className="dashboard-card" key={card.title}>
                                <div className="card-top">
                                    <div className={`card-icon ${card.color}`}>
                                        <Icon size={23} />
                                    </div>

                                    <span className="card-label">
                                        {card.title}
                                    </span>
                                </div>

                                <div className="card-value">
                                    {loading ? "..." : card.value}
                                </div>

                                <div className="card-bottom">
                                    <span>Applications</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Recent Activity */}

                <div className="dashboard-section-heading">
                    <div>
                        <h2>Recent Activity</h2>
                        <p>Latest jobs and student applications</p>
                    </div>
                </div>

                <div className="recent-activity-grid">

                    {/* Recent Jobs */}

                    <div className="activity-panel">
                        <h3>
                            <BriefcaseBusiness size={19} />
                            Recently Created Jobs
                        </h3>

                        {loading ? (
                            <p className="activity-empty">Loading jobs...</p>
                        ) : recentJobs.length === 0 ? (
                            <p className="activity-empty">
                                No jobs created yet.
                            </p>
                        ) : (
                            <div className="activity-list">
                                {recentJobs.map((job) => (
                                    <div
                                        className="activity-item"
                                        key={job.id}
                                    >
                                        <div className="activity-icon orange">
                                            <BriefcaseBusiness size={18} />
                                        </div>

                                        <div className="activity-details">
                                            <strong>{job.title}</strong>
                                            <span>
                                                {job.company || "Company unavailable"}
                                            </span>
                                            <small>
                                                {formatDate(job.createdAt)}
                                            </small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <Link
                            to="/admin/jobs"
                            className="activity-view-link"
                        >
                            View All Jobs <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    {/* Recent Applications */}

                    <div className="activity-panel">
                        <h3>
                            <FileText size={19} />
                            Recent Applications
                        </h3>

                        {loading ? (
                            <p className="activity-empty">
                                Loading applications...
                            </p>
                        ) : recentApplications.length === 0 ? (
                            <p className="activity-empty">
                                No applications received yet.
                            </p>
                        ) : (
                            <div className="activity-list">
                                {recentApplications.map((application) => (
                                    <div
                                        className="activity-item"
                                        key={application.id}
                                    >
                                        <div className="activity-icon blue">
                                            <Users size={18} />
                                        </div>

                                        <div className="activity-details">
                                            <strong>
                                                {application.studentName}
                                            </strong>
                                            <span>
                                                Applied for {application.jobTitle}
                                            </span>
                                            <small>
                                                {formatDate(application.createdAt)}
                                            </small>
                                        </div>

                                        <span
                                            className={`application-status ${application.status?.toLowerCase()}`}
                                        >
                                            {application.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>

                {/* Quick Actions */}

                <div className="dashboard-section-heading quick-heading">
                    <div>
                        <h2>Quick Actions</h2>
                        <p>Manage your recruitment platform</p>
                    </div>
                </div>

                <div className="quick-actions">

                    <Link to="/admin/hr" className="quick-action">
                        <div className="quick-icon blue">
                            <Users size={22} />
                        </div>
                        <div>
                            <h3>Manage HR</h3>
                            <p>Create and manage HR accounts</p>
                        </div>
                        <ArrowUpRight size={19} />
                    </Link>

                    <Link to="/admin/companies" className="quick-action">
                        <div className="quick-icon purple">
                            <Building2 size={22} />
                        </div>
                        <div>
                            <h3>Manage Companies</h3>
                            <p>Add and manage registered companies</p>
                        </div>
                        <ArrowUpRight size={19} />
                    </Link>

                    <Link to="/admin/jobs" className="quick-action">
                        <div className="quick-icon orange">
                            <BriefcaseBusiness size={22} />
                        </div>
                        <div>
                            <h3>Manage Jobs</h3>
                            <p>View and manage job postings</p>
                        </div>
                        <ArrowUpRight size={19} />
                    </Link>

                </div>

                <div className="dashboard-footer">
                    RecruitEase Admin Panel · Manage your recruitment platform
                </div>

            </main>
        </div>
    );
}

export default AdminDashboard;
