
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
    CheckCircle2,
    ShieldCheck,
    Sparkles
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
        <div className="auth-container register-page">

            {/* LEFT SECTION */}
            <section className="auth-left register-left">

                <Link to="/" className="auth-brand">
                    <span className="auth-brand-icon">
                        <BriefcaseBusiness size={25} />
                    </span>
                    <span>RecruitEase</span>
                </Link>

                <div className="auth-left-content register-left-content">

                    <div className="register-trust-badge">
                        <Sparkles size={15} />
                        YOUR CAREER STARTS HERE
                    </div>

                    <h1>
                        Build your future.
                        <span> Find your opportunity.</span>
                    </h1>

                    <p>
                        Take the next step in your career journey.
                        Discover opportunities, connect with employers
                        and move closer to your professional goals.
                    </p>

                    <div className="auth-benefits register-benefits">

                        <div>
                            <CheckCircle2 />
                            <span>Build your professional profile</span>
                        </div>

                        <div>
                            <CheckCircle2 />
                            <span>Discover exciting job opportunities</span>
                        </div>

                        <div>
                            <CheckCircle2 />
                            <span>Track your applications in one place</span>
                        </div>

                    </div>

                    <div className="register-info-card">
                        <div className="register-info-icon">
                            <ShieldCheck size={23} />
                        </div>

                        <div>
                            <strong>Your journey, your future.</strong>
                            <p>
                                Create your account and take control
                                of your career journey.
                            </p>
                        </div>
                    </div>

                </div>

                <p className="auth-left-footer">
                    © 2026 RecruitEase. All rights reserved.
                </p>

            </section>

            {/* RIGHT SECTION */}
            <section className="auth-right register-right">

                <form
                    className="auth-form register-form"
                    onSubmit={handleRegister}
                >

                    <div className="auth-form-heading register-heading">

                        <span className="auth-mobile-brand">
                            <BriefcaseBusiness size={24} />
                            RecruitEase
                        </span>

                        <span className="register-form-tag">
                            GET STARTED FOR FREE
                        </span>

                        <h2>Create your account</h2>

                        <p>
                            Enter your details to join the RecruitEase community.
                        </p>

                    </div>

                    {error && (
                        <div className="auth-error">
                            {typeof error === "string"
                                ? error
                                : "Registration failed. Please try again."}
                        </div>
                    )}

                    {/* FULL NAME */}
                    <div className="auth-input-group">

                        <label htmlFor="register-name">
                            Full Name
                        </label>

                        <div className="auth-input-wrapper">

                            <UserRound size={19} />

                            <input
                                id="register-name"
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoComplete="name"
                                required
                            />

                        </div>
                    </div>

                    {/* EMAIL */}
                    <div className="auth-input-group">

                        <label htmlFor="register-email">
                            Email Address
                        </label>

                        <div className="auth-input-wrapper">

                            <Mail size={19} />

                            <input
                                id="register-email"
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                            />

                        </div>
                    </div>

                    {/* PASSWORD */}
                    <div className="auth-input-group">

                        <label htmlFor="register-password">
                            Password
                        </label>

                        <div className="auth-input-wrapper">

                            <LockKeyhole size={19} />

                            <input
                                id="register-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                required
                            />

                            <button
                                type="button"
                                className="auth-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }
                            </button>

                        </div>
                    </div>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={loading}
                    >
                        <span>
                            {loading ? "Creating Account..." : "Create Account"}
                        </span>

                        {!loading && <ArrowRight size={19} />}
                    </button>

                    <div className="register-secure-note">
                        <ShieldCheck size={16} />
                        Your information is handled securely.
                    </div>

                    <div className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </div>

                    <div className="register-bottom-note">
                        By creating an account, you can start exploring
                        opportunities on RecruitEase.
                    </div>

                </form>

            </section>

        </div>
    );
}

export default Register;
