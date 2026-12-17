
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    MapPin,
    BriefcaseBusiness,
    Building2,
    ArrowUpRight,
    Sparkles
} from "lucide-react";

import api from "../../services/api";
import StudentSidebar from "./StudentSidebar";
import "./BrowseJobs.css";

const BrowseJobs = () => {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/student/jobs");
            setJobs(response.data);
        } catch (error) {
            console.error("Error fetching jobs:", error);
            setError("Unable to load jobs. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const filteredJobs = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!query) return jobs;

        return jobs.filter((job) =>
            [
                job.title,
                job.company,
                job.location,
                job.description
            ].some((value) => value?.toLowerCase().includes(query))
        );
    }, [jobs, searchTerm]);

    const companyCount = new Set(
        jobs.map((job) => job.company).filter(Boolean)
    ).size;

    return (
        <div className="student-page-layout">
            <StudentSidebar />

            <main className="student-page-main browse-page-main">
                <div className="browse-jobs-container">

                    <section className="browse-hero">
                        <div className="browse-hero-content">
                            <span className="browse-eyebrow">
                                <Sparkles size={15} />
                                YOUR NEXT OPPORTUNITY STARTS HERE
                            </span>

                            <h1>
                                Find a job that
                                <span> moves you forward.</span>
                            </h1>

                            <p>
                                Explore opportunities, discover companies,
                                and take the next step in your career.
                            </p>
                        </div>

                        <div className="browse-hero-decoration">
                            <BriefcaseBusiness size={92} strokeWidth={1} />
                        </div>

                        <div className="browse-search-box">
                            <Search size={21} />

                            <input
                                type="text"
                                placeholder="Search by job title, company, or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />

                            {searchTerm && (
                                <button
                                    type="button"
                                    className="clear-search-btn"
                                    onClick={() => setSearchTerm("")}
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </section>

                    <section className="browse-stats">
                        <div className="browse-stat-card">
                            <div className="browse-stat-icon jobs-stat-icon">
                                <BriefcaseBusiness size={21} />
                            </div>
                            <div>
                                <span>Available opportunities</span>
                                <strong>{jobs.length}</strong>
                            </div>
                        </div>

                        <div className="browse-stat-card">
                            <div className="browse-stat-icon companies-stat-icon">
                                <Building2 size={21} />
                            </div>
                            <div>
                                <span>Companies hiring</span>
                                <strong>{companyCount}</strong>
                            </div>
                        </div>
                    </section>

                    <section className="browse-results-section">
                        <div className="browse-results-heading">
                            <div>
                                <span className="browse-section-label">
                                    JOB DISCOVERY
                                </span>
                                <h2>Explore opportunities</h2>
                                <p>
                                    Find roles that match your skills and interests.
                                </p>
                            </div>

                            <span className="browse-results-count">
                                {filteredJobs.length}{" "}
                                {filteredJobs.length === 1 ? "job" : "jobs"} found
                            </span>
                        </div>

                        {loading ? (
                            <div className="browse-state-card">
                                <div className="browse-loader"></div>
                                <h3>Finding opportunities</h3>
                                <p>Please wait while we load available jobs.</p>
                            </div>
                        ) : error ? (
                            <div className="browse-state-card browse-error">
                                <h3>Something went wrong</h3>
                                <p>{error}</p>
                                <button onClick={fetchJobs}>
                                    Try Again
                                </button>
                            </div>
                        ) : jobs.length === 0 ? (
                            <div className="browse-state-card">
                                <BriefcaseBusiness size={38} />
                                <h3>No jobs available yet</h3>
                                <p>
                                    New opportunities will appear here when
                                    companies post openings.
                                </p>
                            </div>
                        ) : filteredJobs.length === 0 ? (
                            <div className="browse-state-card">
                                <Search size={38} />
                                <h3>No matching jobs found</h3>
                                <p>
                                    Try searching with a different job title,
                                    company, or location.
                                </p>
                                <button onClick={() => setSearchTerm("")}>
                                    Clear Search
                                </button>
                            </div>
                        ) : (
                            <div className="jobs-grid">
                                {filteredJobs.map((job) => (
                                    <article className="job-card" key={job.id}>
                                        <div className="job-card-top">
                                            <div className="company-icon">
                                                {job.company?.charAt(0).toUpperCase() || "C"}
                                            </div>

                                            <span className="job-card-tag">
                                                Opportunity
                                            </span>
                                        </div>

                                        <div className="job-card-content">
                                            <h3>{job.title}</h3>

                                            <p className="job-company-name">
                                                <Building2 size={15} />
                                                {job.company || "Company"}
                                            </p>

                                            <p className="job-description">
                                                {job.description ||
                                                    "Explore this opportunity and learn more about the role."}
                                            </p>
                                        </div>

                                        <div className="job-card-footer">
                                            <span className="job-location">
                                                <MapPin size={15} />
                                                {job.location || "Location not specified"}
                                            </span>

                                            <button
                                                className="view-job-btn"
                                                onClick={() =>
                                                    navigate(`/student/jobs/${job.id}`)
                                                }
                                            >
                                                View Details
                                                <ArrowUpRight size={17} />
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>

                </div>
            </main>
        </div>
    );
};

export default BrowseJobs;
