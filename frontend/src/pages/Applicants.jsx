import { useState, useEffect } from "react";
import API, { uploadsURL } from "../services/api";
import toast from "react-hot-toast";
import { HiOutlineClipboardList, HiOutlineDocumentText } from "react-icons/hi";

const Applicants = () => {
  const [applications, setApplications] = useState([]);
  const [internships, setInternships] = useState([]);
  const [selectedInternship, setSelectedInternship] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appsRes, internsRes] = await Promise.all([
          API.get("/applications/all"),
          API.get("/internships"),
        ]);
        setApplications(appsRes.data);
        setInternships(internsRes.data);
      } catch (error) {
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await API.put(`/applications/${appId}/status`, { status: newStatus });
      setApplications((prev) =>
        prev.map((app) =>
          app._id === appId ? { ...app, status: newStatus } : app
        )
      );
      toast.success(`Status updated to ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const filteredApps = selectedInternship
    ? applications.filter(
        (app) => app.internshipId?._id === selectedInternship
      )
    : applications;

  const statusColors = {
    pending: "bg-warning/20 text-warning",
    shortlisted: "bg-blue-500/20 text-blue-400",
    rejected: "bg-danger/20 text-danger",
    selected: "bg-success/20 text-success",
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Applicants</h1>
          <p className="text-text-muted mt-1">
            Review and manage student applications
          </p>
        </div>

        {/* Filter */}
        <select
          value={selectedInternship}
          onChange={(e) => setSelectedInternship(e.target.value)}
          className="px-4 py-2.5 bg-surface border border-border rounded-xl text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
        >
          <option value="">All Internships</option>
          {internships.map((intern) => (
            <option key={intern._id} value={intern._id}>
              {intern.companyName} - {intern.role}
            </option>
          ))}
        </select>
      </div>

      {filteredApps.length === 0 ? (
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-12 text-center">
          <HiOutlineClipboardList className="text-5xl text-text-muted mx-auto mb-4" />
          <p className="text-text-muted text-lg">No applications found.</p>
        </div>
      ) : (
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-xl">
          {/* Desktop table header */}
          <div className="hidden lg:grid grid-cols-7 gap-4 px-6 py-4 bg-surface border-b border-border text-sm font-medium text-text-muted">
            <span>Student</span>
            <span>Roll No.</span>
            <span>CGPA</span>
            <span>Branch</span>
            <span>Company / Role</span>
            <span>Resume</span>
            <span>Status</span>
          </div>

          {filteredApps.map((app) => (
            <div
              key={app._id}
              className="grid grid-cols-1 lg:grid-cols-7 gap-2 lg:gap-4 px-6 py-4 border-b border-border/50 hover:bg-primary/5 transition-colors items-center"
            >
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Student:{" "}
                </span>
                <span className="font-medium text-text-primary">
                  {app.studentId?.name || "N/A"}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Roll:{" "}
                </span>
                <span className="text-text-secondary">
                  {app.studentId?.rollNumber || "N/A"}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  CGPA:{" "}
                </span>
                <span className="text-text-secondary">
                  {app.studentId?.cgpa || "N/A"}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Branch:{" "}
                </span>
                <span className="text-text-secondary">
                  {app.studentId?.branch || "N/A"}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  For:{" "}
                </span>
                <span className="text-text-secondary text-sm">
                  {app.internshipId?.companyName} —{" "}
                  {app.internshipId?.role}
                </span>
              </div>
              <div>
                {app.studentId?.resume ? (
                  <a
                    href={`${uploadsURL}/${app.studentId.resume}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary-light hover:text-primary text-sm transition-colors"
                  >
                    <HiOutlineDocumentText />
                    View
                  </a>
                ) : (
                  <span className="text-text-muted text-sm">No resume</span>
                )}
              </div>
              <div>
                <select
                  value={app.status}
                  onChange={(e) =>
                    handleStatusChange(app._id, e.target.value)
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-0 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer ${
                    statusColors[app.status]
                  }`}
                >
                  <option value="pending">Pending</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="rejected">Rejected</option>
                  <option value="selected">Selected</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applicants;
