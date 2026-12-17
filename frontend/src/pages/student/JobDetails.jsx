
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./JobDetails.css";

const JobDetails = () => {

    const { jobId } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                // Fetch job details
                const response = await api.get(`/student/jobs/${jobId}`);
                setJob(response.data);

            } catch (error) {
                console.error("Job Details Error:", error);
                setError("Unable to load job details.");
                setLoading(false);
                return;
            }

            try {
                // Check application status separately
                const statusResponse = await api.get(
                    `/student/jobs/${jobId}/application-status`
                );

                setApplied(statusResponse.data);

            } catch (error) {
                console.error("Application Status Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [jobId]);

    const handleApply = async () => {

        setApplying(true);
        setMessage("");

        try {
            const response = await api.post(
                `/student/jobs/${jobId}/apply`
            );

            setApplied(true);
            setMessage(
                response.data || "Application submitted successfully!"
            );

        } catch (error) {
            console.error(error);

            if (error.response?.status === 409) {
                setApplied(true);
                setMessage("You have already applied for this job.");
            } else {
                setMessage(
                    error.response?.data?.message ||
                    "Unable to submit application. Please try again."
                );
            }
        } finally {
            setApplying(false);
        }
    };

    if (loading) return <p>Loading job details...</p>;
    if (error) return <p>{error}</p>;
    if (!job) return <p>Job not found.</p>;

    return (
        <div className="job-details-container">

            <button
                className="back-btn"
                onClick={() => navigate("/student/jobs")}
            >
                ← Back to Jobs
            </button>

            <div className="job-details-card">

                <h1>{job.title}</h1>

                <h3>{job.company}</h3>

                <p className="job-details-location">
                    📍 {job.location}
                </p>

                <div className="job-description-section">
                    <h2>Job Description</h2>
                    <p>{job.description}</p>
                </div>

                <button
                    className="apply-job-btn"
                    onClick={handleApply}
                    disabled={applying || applied}
                >
                    {applying
                        ? "Applying..."
                        : applied
                            ? "Already Applied ✓"
                            : "Apply Now"}
                </button>

                {message && (
                    <p className={applied ? "apply-success" : "apply-error"}>
                        {message}
                    </p>
                )}

            </div>

        </div>
    );
};

export default JobDetails;
