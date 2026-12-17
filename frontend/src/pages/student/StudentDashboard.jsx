
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Briefcase,
    FileText,
    Clock,
    CheckCircle,
    XCircle,
    UserRound,
    ArrowRight,
    Search,
    ClipboardList
} from "lucide-react";

import api from "../../services/api";
import StudentSidebar from "./StudentSidebar";

import "./StudentDashboard.css";

const StudentDashboard = () => {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({
        totalApplications: 0,
        applied: 0,
        shortlisted: 0,
        selected: 0,
        rejected: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {
                const response = await api.get("/student/dashboard");
                setDashboard(response.data);

            } catch (error) {
                console.error("Dashboard error:", error);
                setError("Unable to load dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();

    }, []);

    const stats = [
        {
            title: "Total Applications",
            value: dashboard.totalApplications,
            icon: FileText,
            color: "#4f46e5",
            background: "#eef2ff"
        },
        {
            title: "Applied",
            value: dashboard.applied,
            icon: Clock,
            color: "#d97706",
            background: "#fffbeb"
        },
        {
            title: "Shortlisted",
            value: dashboard.shortlisted,
            icon: Briefcase,
            color: "#7c3aed",
            background: "#f5f3ff"
        },
        {
            title: "Selected",
            value: dashboard.selected,
            icon: CheckCircle,
            color: "#16a34a",
            background: "#f0fdf4"
        },
        {
            title: "Rejected",
            value: dashboard.rejected,
            icon: XCircle,
            color: "#dc2626",
            background: "#fef2f2"
        }
    ];

    const actions = [
        {
            title: "Complete Your Profile",
            description: "Keep your personal and professional details updated.",
            icon: UserRound,
            path: "/student/profile"
        },
        {
            title: "Browse Available Jobs",
            description: "Explore opportunities that match your skills.",
            icon: Search,
            path: "/student/jobs"
        },
        {
            title: "Track Applications",
            description: "Check the latest status of your job applications.",
            icon: ClipboardList,
            path: "/student/applications"
        }
    ];

    return (
        <div className="student-dashboard-layout">

            <StudentSidebar />

            <main className="student-dashboard-main">

                {/* Header */}

                <header className="student-dashboard-header">
                    <div>
                        <span className="student-header-label">
                            STUDENT PORTAL
                        </span>

                        <h1>Dashboard</h1>

                        <p>
                            Here's an overview of your career journey.
                        </p>
                    </div>
                </header>

                {/* Welcome Banner */}

                <section className="student-welcome">

                    <div className="student-welcome-content">

                        <span className="student-welcome-tag">
                            YOUR CAREER STARTS HERE
                        </span>

                        <h2>
                            Welcome back, {user.name || "Student"}!
                        </h2>

                        <p>
                            Discover new opportunities, apply for jobs,
                            and take the next step toward your dream career.
                        </p>

                        <button
                            onClick={() => navigate("/student/jobs")}
                        >
                            Explore Jobs
                            <ArrowRight size={17} />
                        </button>

                    </div>

                    <div className="student-welcome-decoration">
                        <Briefcase size={110} />
                    </div>

                </section>

                {/* Statistics */}

                <section className="student-stats-section">

                    <div className="student-section-heading">
                        <div>
                            <h2>Application Overview</h2>
                            <p>Track your job application progress.</p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="student-loading">
                            Loading dashboard statistics...
                        </div>
                    ) : error ? (
                        <p className="student-error">{error}</p>
                    ) : (

                        <div className="student-stats-grid">

                            {stats.map((item) => {

                                const Icon = item.icon;

                                return (
                                    <div
                                        className="student-stat-card"
                                        key={item.title}
                                    >

                                        <div
                                            className="student-stat-icon"
                                            style={{
                                                color: item.color,
                                                background: item.background
                                            }}
                                        >
                                            <Icon size={23} />
                                        </div>

                                        <div className="student-stat-info">
                                            <h3>{item.value}</h3>
                                            <p>{item.title}</p>
                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    )}

                </section>

                {/* Quick Actions */}

                <section className="student-quick-actions">

                    <div className="student-section-heading">
                        <div>
                            <h2>Quick Actions</h2>
                            <p>Everything you need in one place.</p>
                        </div>
                    </div>

                    <div className="student-action-grid">

                        {actions.map((action) => {

                            const Icon = action.icon;

                            return (
                                <div
                                    className="student-action-card"
                                    key={action.title}
                                    onClick={() => navigate(action.path)}
                                >

                                    <div className="student-action-icon">
                                        <Icon size={23} />
                                    </div>

                                    <h3>{action.title}</h3>

                                    <p>{action.description}</p>

                                    <span>
                                        Get Started
                                        <ArrowRight size={16} />
                                    </span>

                                </div>
                            );
                        })}

                    </div>

                </section>

            </main>

        </div>
    );
};

export default StudentDashboard;
