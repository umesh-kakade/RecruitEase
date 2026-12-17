
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    User,
    Briefcase,
    FileText,
    LogOut,
    Menu,
    X
} from "lucide-react";

import "./StudentSidebar.css";

const StudentSidebar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        setIsOpen(false);
        navigate("/login", { replace: true });
    };

    const closeSidebar = () => {
        setIsOpen(false);
    };

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                className="student-sidebar-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
                aria-expanded={isOpen}
            >
                {isOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <button
                    className="student-sidebar-overlay"
                    onClick={closeSidebar}
                    aria-label="Close sidebar"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`student-sidebar ${isOpen ? "sidebar-open" : ""}`}
            >

                <div className="student-sidebar-logo">
                    <div className="student-logo-icon">
                        <Briefcase size={23} />
                    </div>

                    <div>
                        <h2>RecruitEase</h2>
                        <span>STUDENT PORTAL</span>
                    </div>
                </div>

                <div className="student-sidebar-section">
                    <p className="student-sidebar-heading">MAIN MENU</p>

                    <nav className="student-sidebar-nav">

                        <NavLink
                            to="/student/dashboard"
                            onClick={closeSidebar}
                        >
                            <LayoutDashboard size={19} />
                            <span>Dashboard</span>
                        </NavLink>

                        <NavLink
                            to="/student/profile"
                            onClick={closeSidebar}
                        >
                            <User size={19} />
                            <span>My Profile</span>
                        </NavLink>

                        <NavLink
                            to="/student/jobs"
                            onClick={closeSidebar}
                        >
                            <Briefcase size={19} />
                            <span>Browse Jobs</span>
                        </NavLink>

                        <NavLink
                            to="/student/applications"
                            onClick={closeSidebar}
                        >
                            <FileText size={19} />
                            <span>My Applications</span>
                        </NavLink>

                    </nav>
                </div>

                <div className="student-sidebar-bottom">
                    <div className="student-sidebar-help">
                        <p>Build your future</p>
                        <span>Find opportunities and grow your career with RecruitEase.</span>
                    </div>

                    <button
                        className="student-logout-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        <span>Logout</span>
                    </button>
                </div>

            </aside>
        </>
    );
};

export default StudentSidebar;
