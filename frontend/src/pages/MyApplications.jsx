import { useState, useEffect } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { HiOutlineClipboardList } from "react-icons/hi";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const { data } = await API.get("/applications/my");
        setApplications(data);
      } catch (error) {
        toast.error("Failed to load applications");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const statusColors = {
    pending: "bg-warning/20 text-warning border-warning/30",
    shortlisted: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    rejected: "bg-danger/20 text-danger border-danger/30",
    selected: "bg-success/20 text-success border-success/30",
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          My Applications
        </h1>
        <p className="text-text-muted mt-1">
          Track the status of your applications
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-12 text-center">
          <HiOutlineClipboardList className="text-5xl text-text-muted mx-auto mb-4" />
          <p className="text-text-muted text-lg">
            You haven't applied to any internships yet.
          </p>
        </div>
      ) : (
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-xl">
          {/* Table header */}
          <div className="hidden sm:grid grid-cols-4 gap-4 px-6 py-4 bg-surface border-b border-border text-sm font-medium text-text-muted">
            <span>Company</span>
            <span>Role</span>
            <span>Applied On</span>
            <span>Status</span>
          </div>

          {/* Rows */}
          {applications.map((app) => (
            <div
              key={app._id}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 px-6 py-4 border-b border-border/50 hover:bg-primary/5 transition-colors"
            >
              <div>
                <span className="sm:hidden text-xs text-text-muted">
                  Company:{" "}
                </span>
                <span className="font-medium text-text-primary">
                  {app.internshipId?.companyName || "N/A"}
                </span>
              </div>
              <div>
                <span className="sm:hidden text-xs text-text-muted">
                  Role:{" "}
                </span>
                <span className="text-text-secondary">
                  {app.internshipId?.role || "N/A"}
                </span>
              </div>
              <div>
                <span className="sm:hidden text-xs text-text-muted">
                  Applied:{" "}
                </span>
                <span className="text-text-muted text-sm">
                  {new Date(app.appliedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize border ${
                    statusColors[app.status]
                  }`}
                >
                  {app.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
