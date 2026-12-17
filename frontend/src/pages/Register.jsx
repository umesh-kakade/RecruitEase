
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    BriefcaseBusiness,
    UserRound,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    CheckCircle2
} from "lucide-react";

import "./Auth.css";

function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(name, email, password);
            navigate("/student/dashboard");
        } catch (error) {
            setError(
                error.response?.data || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-left">
                <Link to="/" className="auth-brand">
                    <BriefcaseBusiness size={30} />
                    <span>RecruitEase</span>
                </Link>

                <div className="auth-left-content">
                    <span className="auth-tagline">START YOUR JOURNEY</span>

                    <h1>
                        Your next opportunity
                        <span> begins here.</span>
                    </h1>

                    <p>
                        Create your account and explore opportunities
                        that help you grow, learn, and build your career.
                    </p>

                    <div className="auth-benefits">
                        <div>
                            <CheckCircle2 />
                            <span>Create your professional profile</span>
                        </div>
                        <div>
                            <CheckCircle2 />
                            <span>Explore available job opportunities</span>
                        </div>
                        <div>
                            <CheckCircle2 />
                            <span>Track your applications easily</span>
                        </div>
                    </div>
                </div>

                <p className="auth-left-footer">
                    © 2026 RecruitEase. All rights reserved.
                </p>
            </div>

            <div className="auth-right">
                <form className="auth-form" onSubmit={handleRegister}>

                    <div className="auth-form-heading">
                        <span className="auth-mobile-brand">
                            <BriefcaseBusiness size={25} />
                            RecruitEase
                        </span>

                        <h2>Create Account</h2>
                        <p>Join RecruitEase and start your career journey.</p>
                    </div>

                    {error && (
                        <div className="auth-error">
                            {typeof error === "string"
                                ? error
                                : "Registration failed. Please try again."}
                        </div>
                    )}

                    <div className="auth-input-group">
                        <label>Full Name</label>
                        <div className="auth-input-wrapper">
                            <UserRound size={19} />
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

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
                                placeholder="Create a password"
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
                        {loading ? "Creating Account..." : "Create Account"}
                        {!loading && <ArrowRight size={19} />}
                    </button>

                    <p className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </p>

                </form>
            </div>

        </div>
    );
}

export default Register;
