
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    Users,
    LogOut
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function HRSidebar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const menuItems = [
        {
            name: "Dashboard",
            path: "/hr/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Manage Jobs",
            path: "/hr/jobs",
            icon: BriefcaseBusiness
        },
        {
            name: "Applications",
            path: "/hr/applications",
            icon: Users
        }
    ];

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <aside className="hr-sidebar">
            <h2 className="hr-logo">RecruitEase</h2>
            <p className="hr-role">HR PANEL</p>

            <nav>
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "hr-nav-link active" : "hr-nav-link"
                            }
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <button
                className="hr-logout"
                onClick={handleLogout}
            >
                <LogOut size={19} />
                Logout
            </button>
        </aside>
    );
}

export default HRSidebar;
