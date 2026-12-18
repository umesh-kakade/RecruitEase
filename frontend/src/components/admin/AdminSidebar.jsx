
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
    LayoutDashboard,
    Users,
    Building2,
    BriefcaseBusiness,
    LogOut,
    Menu,
    X,
    ShieldCheck,
    UserCog
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import "./AdminSidebar.css";

const AdminSidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    const menuItems = [
        {
            title: "Dashboard",
            path: "/admin/dashboard",
            icon: LayoutDashboard
        },
        {
            title: "Manage HR",
            path: "/admin/hr",
            icon: Users
        },
        {
            title: "Companies",
            path: "/admin/companies",
            icon: Building2
        },
        {
            title: "Manage Jobs",
            path: "/admin/jobs",
            icon: BriefcaseBusiness
        },
        {
            title: "Manage Admins",
            path: "/admin/admins",
            icon: UserCog
        }
    ];

    return (
        <>
            <button
                className="admin-mobile-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle admin sidebar"
            >
                {isOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

            {isOpen && (
                <div
                    className="admin-sidebar-overlay"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>

                <div className="admin-sidebar-brand">
                    <div className="admin-brand-icon">
                        <ShieldCheck size={25} />
                    </div>
                    <div>
                        <h2>RecruitEase</h2>
                        <span>Admin Portal</span>
                    </div>
                </div>

                <div className="admin-sidebar-profile">
                    <div className="admin-avatar">
                        {user?.name?.charAt(0)?.toUpperCase() || "A"}
                    </div>
                    <div className="admin-profile-info">
                        <h4>{user?.name || "Administrator"}</h4>
                        <span>Administrator</span>
                    </div>
                </div>

                <div className="admin-menu-heading">
                    MAIN MENU
                </div>

                <nav className="admin-sidebar-menu">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/admin"}
                                className={({ isActive }) =>
                                    `admin-nav-link ${isActive ? "active" : ""}`
                                }
                                onClick={() => setIsOpen(false)}
                            >
                                <Icon size={20} />
                                <span>{item.title}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="admin-sidebar-bottom">
                    <button
                        className="admin-logout-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>

            </aside>
        </>
    );
};

export default AdminSidebar;
