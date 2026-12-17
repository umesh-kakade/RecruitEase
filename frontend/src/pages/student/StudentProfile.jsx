
import { useEffect, useState } from "react";
import {
    UserRound,
    Mail,
    Phone,
    Calendar,
    MapPin,
    GraduationCap,
    Code,
    FileText,
    Save,
    Edit3,
    CheckCircle,
    Upload,
    Download
} from "lucide-react";

import api from "../../services/api";
import StudentSidebar from "./StudentSidebar";

import "./StudentProfile.css";

const initialProfile = {
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    city: "",
    state: "",
    college: "",
    degree: "",
    graduationYear: "",
    skills: "",
    summary: ""
};

const StudentProfile = () => {

    const [profile, setProfile] = useState(initialProfile);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [selectedResume, setSelectedResume] = useState(null);
    const [resumeFileName, setResumeFileName] = useState("");
    const [resumeUploading, setResumeUploading] = useState(false);
    const [resumeDownloading, setResumeDownloading] = useState(false);
    const [resumeMessage, setResumeMessage] = useState("");
    const [resumeError, setResumeError] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await api.get("/student/profile");

            setProfile({
                ...initialProfile,
                ...response.data,
                dateOfBirth: response.data.dateOfBirth || "",
                graduationYear: response.data.graduationYear || ""
            });
            setResumeFileName(response.data.resumeFileName || "");

        } catch (err) {
            console.error("Profile loading error:", err);
            setError("Unable to load your profile.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = async (e) => {
        e.preventDefault();

        setSaving(true);
        setMessage("");
        setError("");

        try {
            const payload = {
                ...profile,
                graduationYear: profile.graduationYear
                    ? Number(profile.graduationYear)
                    : null,
                dateOfBirth: profile.dateOfBirth || null
            };

            const response = await api.put("/student/profile", payload);

            setProfile({
                ...initialProfile,
                ...response.data,
                dateOfBirth: response.data.dateOfBirth || "",
                graduationYear: response.data.graduationYear || ""
            });

            const savedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            savedUser.name = response.data.name;
            localStorage.setItem("user", JSON.stringify(savedUser));

            setEditing(false);
            setMessage("Profile updated successfully!");

        } catch (err) {
            console.error("Profile update error:", err);
            setError(
                err.response?.data?.message || "Unable to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleResumeUpload = async () => {
        if (!selectedResume) {
            setResumeError("Please select a PDF resume.");
            return;
        }

        if (selectedResume.type !== "application/pdf" ||
            !selectedResume.name.toLowerCase().endsWith(".pdf")) {
            setResumeError("Only PDF files are allowed.");
            return;
        }

        if (selectedResume.size > 10 * 1024 * 1024) {
            setResumeError("File size must not exceed 10MB.");
            return;
        }

        const formData = new FormData();
        formData.append("file", selectedResume);

        setResumeUploading(true);
        setResumeMessage("");
        setResumeError("");

        try {
            const response = await api.post(
                "/student/resume/upload",
                formData
            );

            setResumeFileName(
                response.data.fileName ||
                response.data.filename ||
                selectedResume.name
            );

            setResumeMessage("Resume uploaded successfully!");
            setSelectedResume(null);

        } catch (err) {
            console.error("Resume upload error:", err);

            setResumeError(
                err.response?.data?.message ||
                "Unable to upload resume."
            );
        } finally {
            setResumeUploading(false);
        }
    };

    const handleResumeDownload = async () => {
        setResumeDownloading(true);
        setResumeError("");

        try {
            const response = await api.get(
                "/student/resume/download",
                {
                    responseType: "blob"
                }
            );

            const blob = new Blob([response.data], {
                type: "application/pdf"
            });

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "resume.pdf";

            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);

        } catch (err) {
            console.error("Resume download error:", err);
            setResumeError("Unable to download resume.");
        } finally {
            setResumeDownloading(false);
        }
    };

    const fields = [
        profile.name,
        profile.email,
        profile.phone,
        profile.dateOfBirth,
        profile.address,
        profile.city,
        profile.state,
        profile.college,
        profile.degree,
        profile.graduationYear,
        profile.skills,
        profile.summary
    ];

    const completion = Math.round(
        (fields.filter(value =>
            value !== null && String(value).trim() !== ""
        ).length / fields.length) * 100
    );

    const initials = profile.name
        ? profile.name.charAt(0).toUpperCase()
        : "S";

    if (loading) {
        return (
            <div className="student-dashboard-layout">
                <StudentSidebar />
                <main className="student-profile-main">
                    <p>Loading your profile...</p>
                </main>
            </div>
        );
    }

    return (
        <div className="student-dashboard-layout">

            <StudentSidebar />

            <main className="student-profile-main">

                <div className="profile-page-header">
                    <div>
                        <h1>My Profile</h1>
                        <p>Manage your personal and professional information.</p>
                    </div>

                    {!editing && (
                        <button
                            className="profile-edit-btn"
                            onClick={() => setEditing(true)}
                        >
                            <Edit3 size={17} />
                            Edit Profile
                        </button>
                    )}
                </div>

                {message && (
                    <div className="profile-success">
                        <CheckCircle size={18} />
                        {message}
                    </div>
                )}

                {error && (
                    <div className="profile-error">
                        {error}
                    </div>
                )}

                {/* Profile Overview */}

                <section className="profile-overview-card">

                    <div className="profile-user-info">

                        <div className="profile-avatar">
                            {initials}
                        </div>

                        <div>
                            <h2>{profile.name || "Your Name"}</h2>
                            <p>
                                <Mail size={15} />
                                {profile.email || "Email not available"}
                            </p>
                            <span className="profile-role-badge">
                                Student Account
                            </span>
                        </div>

                    </div>

                    <div className="profile-completion">

                        <div className="completion-header">
                            <span>Profile Completion</span>
                            <strong>{completion}%</strong>
                        </div>

                        <div className="completion-progress">
                            <div
                                style={{ width: `${completion}%` }}
                            />
                        </div>

                        <small>
                            Complete your profile to improve your visibility.
                        </small>

                    </div>

                </section>

                <form onSubmit={handleSave}>

                    {/* Personal Information */}

                    <section className="profile-section-card">

                        <div className="profile-section-heading">
                            <div className="profile-section-icon">
                                <UserRound size={20} />
                            </div>

                            <div>
                                <h2>Personal Information</h2>
                                <p>Your basic personal details</p>
                            </div>
                        </div>

                        <div className="profile-form-grid">

                            <div className="profile-field">
                                <label>Full Name</label>
                                <input
                                    name="name"
                                    value={profile.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    disabled={!editing}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Email Address</label>
                                <input
                                    value={profile.email}
                                    disabled
                                />
                            </div>

                            <div className="profile-field">
                                <label>Phone Number</label>
                                <input
                                    name="phone"
                                    value={profile.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    disabled={!editing}
                                />
                            </div>

                            <div className="profile-field">
                                <label>Date of Birth</label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={profile.dateOfBirth}
                                    onChange={handleChange}
                                    disabled={!editing}
                                />
                            </div>

                        </div>

                    </section>

                    {/* Address */}

                    <section className="profile-section-card">

                        <div className="profile-section-heading">
                            <div className="profile-section-icon">
                                <MapPin size={20} />
                            </div>

                            <div>
                                <h2>Address Details</h2>
                                <p>Where are you currently located?</p>
                            </div>
                        </div>

                        <div className="profile-form-grid">

                            <div className="profile-field full-width">
                                <label>Address</label>
                                <input
                                    name="address"
                                    value={profile.address}
                                    onChange={handleChange}
                                    placeholder="Enter your address"
                                    disabled={!editing}
                                />
                            </div>

                            <div className="profile-field">
                                <label>City</label>
                                <input
                                    name="city"
                                    value={profile.city}
                                    onChange={handleChange}
                                    placeholder="Enter city"
                                    disabled={!editing}
                                />
                            </div>

                            <div className="profile-field">
                                <label>State</label>
                                <input
                                    name="state"
                                    value={profile.state}
                                    onChange={handleChange}
                                    placeholder="Enter state"
                                    disabled={!editing}
                                />
                            </div>

                        </div>

                    </section>

                    {/* Education */}

                    <section className="profile-section-card">

                        <div className="profile-section-heading">
                            <div className="profile-section-icon">
                                <GraduationCap size={20} />
                            </div>

                            <div>
                                <h2>Education Details</h2>
                                <p>Your academic background</p>
                            </div>
                        </div>

                        <div className="profile-form-grid">

                            <div className="profile-field full-width">
                                <label>College / University</label>
                                <input
                                    name="college"
                                    value={profile.college}
                                    onChange={handleChange}
                                    placeholder="Enter college name"
                                    disabled={!editing}
                                />
                            </div>

                            <div className="profile-field">
                                <label>Degree</label>
                                <input
                                    name="degree"
                                    value={profile.degree}
                                    onChange={handleChange}
                                    placeholder="e.g. B.Sc Computer Science"
                                    disabled={!editing}
                                />
                            </div>

                            <div className="profile-field">
                                <label>Graduation Year</label>
                                <input
                                    type="number"
                                    name="graduationYear"
                                    value={profile.graduationYear}
                                    onChange={handleChange}
                                    placeholder="e.g. 2025"
                                    disabled={!editing}
                                    min="1950"
                                    max="2100"
                                />
                            </div>

                        </div>

                    </section>

                    {/* Skills */}

                    <section className="profile-section-card">

                        <div className="profile-section-heading">
                            <div className="profile-section-icon">
                                <Code size={20} />
                            </div>

                            <div>
                                <h2>Technical Skills</h2>
                                <p>Highlight your technical expertise</p>
                            </div>
                        </div>

                        <div className="profile-field">
                            <label>Skills</label>
                            <textarea
                                name="skills"
                                value={profile.skills}
                                onChange={handleChange}
                                placeholder="Java, Spring Boot, React, MySQL..."
                                disabled={!editing}
                                rows="3"
                            />
                            <small>Separate your skills using commas.</small>
                        </div>

                    </section>

                    {/* Resume Upload */}

                    <section className="profile-section-card">

                        <div className="profile-section-heading">

                            <div className="profile-section-icon">
                                <FileText size={20} />
                            </div>

                            <div>
                                <h2>My Resume</h2>
                                <p>Upload your latest resume in PDF format</p>
                            </div>

                        </div>

                        <div className="resume-upload-section">

                            <input
                                type="file"
                                accept=".pdf,application/pdf"
                                onChange={(e) => {
                                    setSelectedResume(e.target.files[0] || null);
                                    setResumeMessage("");
                                    setResumeError("");
                                }}
                            />

                            <small>PDF format only. Maximum file size: 10MB.</small>

                            {selectedResume && (
                                <p>
                                    Selected file: {selectedResume.name}
                                </p>
                            )}

                            {resumeFileName && (
                                <p>
                                    Uploaded resume: <strong>{resumeFileName}</strong>
                                </p>
                            )}

                            <div className="resume-actions">

                                <button
                                    type="button"
                                    className="profile-save-btn"
                                    onClick={handleResumeUpload}
                                    disabled={!selectedResume || resumeUploading}
                                >
                                    <Upload size={17} />
                                    {resumeUploading ? "Uploading..." : "Upload Resume"}
                                </button>

                                <button
                                    type="button"
                                    className="profile-edit-btn"
                                    onClick={handleResumeDownload}
                                    disabled={resumeDownloading}
                                >
                                    <Download size={17} />
                                    {resumeDownloading ? "Downloading..." : "Download Resume"}
                                </button>

                            </div>

                            {resumeMessage && (
                                <div className="profile-success">
                                    <CheckCircle size={18} />
                                    {resumeMessage}
                                </div>
                            )}

                            {resumeError && (
                                <div className="profile-error">
                                    {resumeError}
                                </div>
                            )}

                        </div>

                    </section>

                    {/* Summary */}

                    <section className="profile-section-card">

                        <div className="profile-section-heading">
                            <div className="profile-section-icon">
                                <FileText size={20} />
                            </div>

                            <div>
                                <h2>Professional Summary</h2>
                                <p>Introduce yourself to potential employers</p>
                            </div>
                        </div>

                        <div className="profile-field">
                            <label>About Me</label>
                            <textarea
                                name="summary"
                                value={profile.summary}
                                onChange={handleChange}
                                placeholder="Write a short professional summary..."
                                disabled={!editing}
                                rows="4"
                            />
                        </div>

                    </section>

                    {editing && (
                        <div className="profile-form-actions">

                            <button
                                type="button"
                                className="profile-cancel-btn"
                                onClick={() => {
                                    setEditing(false);
                                    setMessage("");
                                    setError("");
                                    fetchProfile();
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="profile-save-btn"
                                disabled={saving}
                            >
                                <Save size={17} />
                                {saving ? "Saving..." : "Save Changes"}
                            </button>

                        </div>
                    )}

                </form>

            </main>

        </div>
    );
};

export default StudentProfile;
