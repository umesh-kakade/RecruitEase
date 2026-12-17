
import "./HRDashboard.css";
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Users,
  UserCheck,
  Trophy,
  Clock,
  XCircle,
  RefreshCw,
  FileText,
  ArrowUpRight,
  CalendarDays
} from "lucide-react";

import HRSidebar from "../../components/hr/HRSidebar";
import api from "../../services/api";

function HRDashboard() {
  const [dashboard, setDashboard] = useState({
    totalJobs: 0,
    totalApplicants: 0,
    pending: 0,
    shortlisted: 0,
    selected: 0,
    rejected: 0
  });

  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  
  const fetchDashboard = async () => {
      try {
          setLoading(true);
          setError("");

          const [dashboardResponse, activityResponse] = await Promise.all([
              api.get("/hr/dashboard"),
              api.get("/hr/recent-activity")
          ]);

          setDashboard(dashboardResponse.data);
          setRecentJobs(activityResponse.data.recentJobs || []);
          setRecentApplications(activityResponse.data.recentApplications || []);

      } catch (err) {
          console.error("Dashboard error:", err);
          setError("Unable to load dashboard data.");
      } finally {
          setLoading(false);
      }
  };


  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = [
    {
      title: "Total Jobs",
      value: dashboard.totalJobs,
      icon: BriefcaseBusiness,
      color: "blue",
      description: "Your active job postings"
    },
    {
      title: "Total Applicants",
      value: dashboard.totalApplicants,
      icon: Users,
      color: "purple",
      description: "Applications received"
    },
    {
      title: "Pending",
      value: dashboard.pending,
      icon: Clock,
      color: "orange",
      description: "Awaiting review"
    },
    {
      title: "Shortlisted",
      value: dashboard.shortlisted,
      icon: UserCheck,
      color: "cyan",
      description: "Candidates shortlisted"
    },
    {
      title: "Selected",
      value: dashboard.selected,
      icon: Trophy,
      color: "green",
      description: "Successful candidates"
    },
    {
      title: "Rejected",
      value: dashboard.rejected,
      icon: XCircle,
      color: "red",
      description: "Applications rejected"
    }
  ];

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="hr-layout">
      <HRSidebar />

      <main className="hr-main">

        <header className="hr-topbar">
          <div className="hr-page-heading">
            <span className="hr-eyebrow">RECRUITMENT MANAGEMENT</span>
            <h1>Dashboard Overview</h1>
            <p>Monitor your hiring activities and recruitment progress.</p>
          </div>

          <button
            className="hr-refresh-btn"
            onClick={fetchDashboard}
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? "hr-spin" : ""} />
            Refresh
          </button>
        </header>

        {loading ? (
          <div className="hr-loading">Loading dashboard...</div>
        ) : error ? (
          <div className="hr-error">{error}</div>
        ) : (
          <>
            <section className="hr-welcome-banner">
              <div>
                <span>YOUR RECRUITMENT WORKSPACE</span>
                <h2>Welcome back!</h2>
                <p>
                  Here's what's happening with your recruitment activities.
                  Keep track of jobs, candidates and hiring progress.
                </p>
              </div>

              <div className="hr-banner-icon">
                <BriefcaseBusiness size={48} />
              </div>
            </section>

            <section className="hr-section">
              <div className="hr-section-heading">
                <div>
                  <h2>Recruitment Statistics</h2>
                  <p>An overview of your hiring performance</p>
                </div>
              </div>

              <div className="hr-stats-grid">
                {stats.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div className="hr-stat-card" key={item.title}>
                      <div className="hr-stat-top">
                        <div className={`hr-stat-icon ${item.color}`}>
                          <Icon size={21} />
                        </div>
                        <ArrowUpRight size={18} className="hr-stat-arrow" />
                      </div>

                      <h3>{item.value}</h3>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="hr-activity-section">
              <div className="hr-section-heading">
                <div>
                  <h2>Recent Activity</h2>
                  <p>Stay updated with your latest recruitment activities</p>
                </div>
              </div>

              <div className="hr-activity-grid">

                <div className="hr-activity-panel">
                  <div className="hr-panel-heading">
                    <div className="hr-panel-title">
                      <div className="hr-panel-icon blue">
                        <BriefcaseBusiness size={19} />
                      </div>
                      <div>
                        <h3>Recent Jobs</h3>
                        <p>Your latest job postings</p>
                      </div>
                    </div>
                    <span className="hr-count">{recentJobs.length}</span>
                  </div>

                  {recentJobs.length === 0 ? (
                    <div className="hr-empty">
                      <BriefcaseBusiness size={30} />
                      <p>No jobs created yet.</p>
                    </div>
                  ) : (
                    <div className="hr-activity-list">
                      {recentJobs.map((job) => (
                        <div className="hr-job-item" key={job.id}>
                          <div className="hr-job-icon">
                            <BriefcaseBusiness size={19} />
                          </div>

                          <div className="hr-job-info">
                            <h4>{job.title}</h4>
                            <p>{job.company || "Company not specified"}</p>
                            <span>
                              <CalendarDays size={13} />
                              {formatDate(job.createdAt)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="hr-activity-panel">
                  <div className="hr-panel-heading">
                    <div className="hr-panel-title">
                      <div className="hr-panel-icon purple">
                        <FileText size={19} />
                      </div>
                      <div>
                        <h3>Recent Applications</h3>
                        <p>Latest candidate applications</p>
                      </div>
                    </div>
                    <span className="hr-count">
                      {recentApplications.length}
                    </span>
                  </div>

                  {recentApplications.length === 0 ? (
                    <div className="hr-empty">
                      <Users size={30} />
                      <p>No applications received yet.</p>
                    </div>
                  ) : (
                    <div className="hr-activity-list">
                      {recentApplications.map((application) => (
                        <div className="hr-application-item" key={application.id}>
                          <div className="hr-candidate-avatar">
                            {application.studentName?.charAt(0)?.toUpperCase() || "S"}
                          </div>

                          <div className="hr-application-info">
                            <h4>{application.studentName}</h4>
                            <p>Applied for {application.jobTitle}</p>

                            <span>
                              <CalendarDays size={13} />
                              {formatDate(application.createdAt)}
                            </span>
                          </div>

                          <span
                            className={`hr-status ${application.status?.toLowerCase()}`}
                          >
                            {application.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </section>
          </>
        )}

        <footer className="hr-dashboard-footer">
          <span>RecruitEase</span>
          <span>Recruitment Management Platform</span>
        </footer>

      </main>
    </div>
  );
}

export default HRDashboard;
