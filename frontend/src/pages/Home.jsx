
import { Link } from "react-router-dom";

import {
    BriefcaseBusiness,
    Search,
    Users,
    FileText,
    ArrowRight,
    CheckCircle2,
    Building2,
    Target
} from "lucide-react";

import "./Home.css";

const Home = () => {
    return (
        <div className="home-page">

            {/* NAVBAR */}
            <header className="home-navbar">

                <Link to="/" className="home-logo">
                    <span className="home-logo-icon">
                        <BriefcaseBusiness size={23} />
                    </span>
                    <span>Recruit<span>Ease</span></span>
                </Link>

                <nav className="home-nav-links">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How It Works</a>
                </nav>

                <div className="home-nav-actions">

                    <Link to="/login" className="home-login-btn">
                        Login
                    </Link>

                    <Link to="/register" className="home-register-btn">
                        Get Started <ArrowRight size={16} />
                    </Link>

                </div>

            </header>


            {/* HERO SECTION */}
            <section className="home-hero" id="home">

                <div className="home-hero-content">

                    <span className="home-hero-tag">
                        <Target size={15} />
                        YOUR CAREER JOURNEY STARTS HERE
                    </span>

                    <h1>
                        Find Your Dream Job.
                        <span> Build Your Future.</span>
                    </h1>

                    <p>
                        RecruitEase brings students, recruiters, and
                        opportunities together. Discover jobs, connect
                        with companies, and manage your career journey
                        in one place.
                    </p>

                    <div className="home-hero-actions">

                        <Link to="/register" className="home-primary-btn">
                            Create an Account
                            <ArrowRight size={18} />
                        </Link>

                        <Link to="/login" className="home-secondary-btn">
                            Login to Your Account
                        </Link>

                    </div>

                    <div className="home-hero-points">

                        <span>
                            <CheckCircle2 size={16} />
                            Discover opportunities
                        </span>

                        <span>
                            <CheckCircle2 size={16} />
                            Track applications
                        </span>

                    </div>

                </div>


                {/* HERO VISUAL */}
                <div className="home-hero-visual">

                    <div className="home-visual-card">

                        <div className="home-visual-top">

                            <div>
                                <span className="home-visual-label">
                                    CAREER OPPORTUNITIES
                                </span>

                                <h3>Explore your next move</h3>
                            </div>

                            <span className="home-visual-icon">
                                <BriefcaseBusiness size={23} />
                            </span>

                        </div>


                        <div className="home-visual-job">

                            <span className="home-job-icon blue">
                                <Building2 size={20} />
                            </span>

                            <div>
                                <strong>Software Developer</strong>
                                <span>Technology & Development</span>
                            </div>

                            <ArrowRight size={17} />

                        </div>


                        <div className="home-visual-job">

                            <span className="home-job-icon purple">
                                <FileText size={20} />
                            </span>

                            <div>
                                <strong>Frontend Developer</strong>
                                <span>Web Development</span>
                            </div>

                            <ArrowRight size={17} />

                        </div>


                        <div className="home-visual-job">

                            <span className="home-job-icon green">
                                <Users size={20} />
                            </span>

                            <div>
                                <strong>Backend Developer</strong>
                                <span>Software Engineering</span>
                            </div>

                            <ArrowRight size={17} />

                        </div>


                        <div className="home-visual-footer">
                            <CheckCircle2 size={17} />
                            Your next opportunity is waiting.
                        </div>

                    </div>


                    <div className="home-floating-card">

                        <span className="home-floating-icon">
                            <CheckCircle2 size={20} />
                        </span>

                        <div>
                            <strong>Stay organized</strong>
                            <span>Track your applications</span>
                        </div>

                    </div>

                </div>

            </section>


            {/* FEATURES */}
            <section className="home-features" id="features">

                <div className="home-section-heading">

                    <span>WHY RECRUITEASE?</span>

                    <h2>Everything you need to move forward</h2>

                    <p>
                        A simple platform to make job discovery and
                        recruitment management easier.
                    </p>

                </div>


                <div className="home-feature-grid">

                    <article className="home-feature-card">

                        <div className="home-feature-icon blue">
                            <Search size={25} />
                        </div>

                        <h3>Discover Jobs</h3>

                        <p>
                            Explore available opportunities and find roles
                            that match your interests and skills.
                        </p>

                    </article>


                    <article className="home-feature-card">

                        <div className="home-feature-icon purple">
                            <FileText size={25} />
                        </div>

                        <h3>Manage Applications</h3>

                        <p>
                            Apply for jobs and track your application
                            progress from one dashboard.
                        </p>

                    </article>


                    <article className="home-feature-card">

                        <div className="home-feature-icon green">
                            <Users size={25} />
                        </div>

                        <h3>Recruiter Dashboard</h3>

                        <p>
                            Help recruiters manage job openings and
                            review student applications.
                        </p>

                    </article>

                </div>

            </section>


            {/* HOW IT WORKS */}
            <section className="home-how-section" id="how-it-works">

                <div className="home-section-heading">

                    <span>GET STARTED</span>

                    <h2>Your journey in three simple steps</h2>

                    <p>
                        Start exploring opportunities with RecruitEase.
                    </p>

                </div>


                <div className="home-steps-grid">

                    <div className="home-step">

                        <span className="home-step-number">01</span>

                        <h3>Create Your Account</h3>

                        <p>
                            Register and set up your profile to get started.
                        </p>

                    </div>


                    <div className="home-step">

                        <span className="home-step-number">02</span>

                        <h3>Explore Opportunities</h3>

                        <p>
                            Browse available jobs and find suitable roles.
                        </p>

                    </div>


                    <div className="home-step">

                        <span className="home-step-number">03</span>

                        <h3>Apply & Track</h3>

                        <p>
                            Apply for opportunities and monitor your progress.
                        </p>

                    </div>

                </div>

            </section>


            {/* CALL TO ACTION */}
            <section className="home-cta">

                <div>

                    <span>TAKE THE NEXT STEP</span>

                    <h2>Ready to move your career forward?</h2>

                    <p>
                        Create your RecruitEase account and start exploring
                        new opportunities.
                    </p>

                </div>

                <Link to="/register" className="home-cta-btn">
                    Join RecruitEase <ArrowRight size={18} />
                </Link>

            </section>


            {/* FOOTER */}
            <footer className="home-footer">

                <Link to="/" className="home-logo">

                    <span className="home-logo-icon">
                        <BriefcaseBusiness size={21} />
                    </span>

                    <span>Recruit<span>Ease</span></span>

                </Link>

                <p>
                    Connecting talent with opportunities.
                </p>

                <span className="home-copyright">
                    © {new Date().getFullYear()} RecruitEase.
                    All rights reserved.
                </span>

            </footer>

        </div>
    );
};

export default Home;
