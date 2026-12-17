
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    BriefcaseBusiness,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    CheckCircle2
} from "lucide-react";

import "./Auth.css";

function Login({
    expectedRole = "STUDENT",
    loginTitle = "Student",
    dashboardPath = "/student/dashboard",
    showRegister = true
}) {
    const { login, logout } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

   const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const user = await login(email, password);

            const userRole = user.role?.toUpperCase().replace("ROLE_", "");

            if (userRole !== expectedRole) {
                logout();
                setError(
                    `Access denied. Please use the ${loginTitle} login page.`
                );
                return;
            }

            navigate(dashboardPath, { replace: true });

        } catch (error) {
            setError(
                error.response?.data || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`auth-container auth-${expectedRole.toLowerCase()}`}>

            <div className="auth-left">
                <Link to="/" className="auth-brand">
                    <BriefcaseBusiness size={30} />
                    <span>RecruitEase</span>
                </Link>

                
                <div className="auth-left-content">

                    {expectedRole === "ADMIN" ? (
                        <>
                            <span className="auth-tagline">
                                ADMINISTRATION PORTAL
                            </span>

                            <h1>
                                Manage your
                                <span> recruitment platform.</span>
                            </h1>

                            <p>
                                Take control of RecruitEase. Manage HR accounts,
                                companies, job listings and platform activities
                                from one centralized dashboard.
                            </p>

                            <div className="auth-benefits">
                                <div>
                                    <CheckCircle2 />
                                    <span>Manage HR accounts</span>
                                </div>
                                <div>
                                    <CheckCircle2 />
                                    <span>Manage companies and jobs</span>
                                </div>
                                <div>
                                    <CheckCircle2 />
                                    <span>Monitor platform activities</span>
                                </div>
                            </div>
                        </>
                    ) : expectedRole === "HR" ? (
                        <>
                            <span className="auth-tagline">
                                RECRUITER PORTAL
                            </span>

                            <h1>
                                Find the right
                                <span> talent for your team.</span>
                            </h1>

                            <p>
                                Simplify your recruitment process. Create job
                                openings, review student applications and find
                                the right candidates for your organization.
                            </p>

                            <div className="auth-benefits">
                                <div>
                                    <CheckCircle2 />
                                    <span>Publish and manage job openings</span>
                                </div>
                                <div>
                                    <CheckCircle2 />
                                    <span>Review student applications</span>
                                </div>
                                <div>
                                    <CheckCircle2 />
                                    <span>Manage candidate selection</span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <span className="auth-tagline">
                                YOUR CAREER STARTS HERE
                            </span>

                            <h1>
                                Welcome back to your
                                <span> career journey.</span>
                            </h1>

                            <p>
                                Connect with opportunities, discover your potential,
                                and take the next step towards your dream career.
                            </p>

                            <div className="auth-benefits">
                                <div>
                                    <CheckCircle2 />
                                    <span>Discover career opportunities</span>
                                </div>
                                <div>
                                    <CheckCircle2 />
                                    <span>Track your job applications</span>
                                </div>
                                <div>
                                    <CheckCircle2 />
                                    <span>Build your professional future</span>
                                </div>
                            </div>
                        </>
                    )}

                </div>


                <p className="auth-left-footer">
                    © 2026 RecruitEase. All rights reserved.
                </p>
            </div>

            <div className="auth-right">
                <form className="auth-form" onSubmit={handleLogin}>

                    <div className="auth-form-heading">
                        <span className="auth-mobile-brand">
                            <BriefcaseBusiness size={25} />
                            RecruitEase
                        </span>

                        <h2>Welcome Back!</h2>
                        <p>Sign in to your {loginTitle} account.</p>
                    </div>

                    {error && (
                        <div className="auth-error">
                            {typeof error === "string"
                                ? error
                                : "Login failed. Please try again."}
                        </div>
                    )}

                    <div className="auth-input-group">
                        <label>Email Address</label>
                        <div className="auth-input-wrapper">
                            <Mail size={19} />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="auth-input-group">
                        <label>Password</label>
                        <div className="auth-input-wrapper">
                            <LockKeyhole size={19} />
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="auth-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                        {!loading && <ArrowRight size={19} />}
                    </button>

                    {showRegister && (
                        <p className="auth-switch">
                            Don't have an account?
                            <Link to="/register"> Create Account</Link>
                        </p>
                    )}

                </form>
            </div>

        </div>
    );
}

export default Login;
