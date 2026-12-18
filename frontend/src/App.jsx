
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/Home";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";
import HRLogin from "./pages/HRLogin";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageHR from "./pages/admin/ManageHR";
import ManageCompanies from "./pages/admin/ManageCompanies";
import ManageJobs from "./pages/admin/ManageJobs";
import ManageAdmins from "./pages/admin/ManageAdmins";

import HRDashboard from "./pages/hr/HRDashboard";
import HRJobs from "./pages/hr/HRJobs";
import HRApplicants from "./pages/hr/HRApplicants";
import HRApplications from "./pages/hr/HRApplications";

import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./pages/student/StudentProfile";
import BrowseJobs from "./pages/student/BrowseJobs";
import JobDetails from "./pages/student/JobDetails";
import StudentApplications from "./pages/student/StudentApplications";

// Protected Route
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user } = useAuth();
    const token = localStorage.getItem("token");

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    const userRole = user.role?.toUpperCase().replace("ROLE_", "");

    if (!allowedRoles.includes(userRole)) {
        return <Navigate to="/" replace />;
    }

    return children;
};

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* PUBLIC ROUTES */}
                <Route path="/" element={<Home />} />

                {/* Student Login */}
                <Route path="/login" element={<Login />} />
                <Route path="/student/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* HR Login */}
                <Route path="/hr" element={<HRLogin />} />
                <Route path="/hr/login" element={<Navigate to="/hr" replace />} />

                {/* Admin Login */}
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/login" element={<Navigate to="/admin" replace />} />


                {/* ADMIN ROUTES */}

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/hr"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <ManageHR />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/companies"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <ManageCompanies />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/jobs"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <ManageJobs />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/admins"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <ManageAdmins />
                        </ProtectedRoute>
                    }
                />


                {/* HR ROUTES */}

                <Route
                    path="/hr/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["HR"]}>
                            <HRDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/hr/jobs"
                    element={
                        <ProtectedRoute allowedRoles={["HR"]}>
                            <HRJobs />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/hr/jobs/:jobId/applicants"
                    element={
                        <ProtectedRoute allowedRoles={["HR"]}>
                            <HRApplicants />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/hr/applications"
                    element={
                        <ProtectedRoute allowedRoles={["HR"]}>
                            <HRApplications />
                        </ProtectedRoute>
                    }
                />


                {/* STUDENT ROUTES */}

                <Route
                    path="/student/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={["STUDENT"]}>
                            <StudentDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/profile"
                    element={
                        <ProtectedRoute allowedRoles={["STUDENT"]}>
                            <StudentProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/jobs"
                    element={
                        <ProtectedRoute allowedRoles={["STUDENT"]}>
                            <BrowseJobs />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/jobs/:jobId"
                    element={
                        <ProtectedRoute allowedRoles={["STUDENT"]}>
                            <JobDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/student/applications"
                    element={
                        <ProtectedRoute allowedRoles={["STUDENT"]}>
                            <StudentApplications />
                        </ProtectedRoute>
                    }
                />


                {/* UNKNOWN URLS */}
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
