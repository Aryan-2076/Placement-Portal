import { useState, useEffect } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import {
  HiOutlineBriefcase,
  HiOutlineCurrencyRupee,
  HiOutlineCalendar,
  HiOutlineAcademicCap,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from "react-icons/hi";

const Internships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [applyingId, setApplyingId] = useState(null);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const { data } = await API.get("/internships");
        setInternships(data);
      } catch (error) {
        toast.error("Failed to load internships");
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  const handleApply = async (internshipId) => {
    setApplyingId(internshipId);
    try {
      const { data } = await API.post(`/applications/${internshipId}`);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Application failed");
    } finally {
      setApplyingId(null);
    }
  };

  const isDeadlinePassed = (deadline) => new Date(deadline) < new Date();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Internship Opportunities
        </h1>
        <p className="text-text-muted mt-1">
          Browse and apply for the latest placements
        </p>
      </div>

      {internships.length === 0 ? (
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-12 text-center">
          <HiOutlineBriefcase className="text-5xl text-text-muted mx-auto mb-4" />
          <p className="text-text-muted text-lg">
            No internships available yet. Check back later!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map((intern) => (
            <div
              key={intern._id}
              className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-primary/30 transition-all group"
            >
              {/* Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-accent/30 rounded-xl flex items-center justify-center group-hover:from-primary/50 group-hover:to-accent/50 transition-all">
                    <HiOutlineBriefcase className="text-primary-light text-2xl" />
                  </div>
                  {isDeadlinePassed(intern.deadline) && (
                    <span className="px-3 py-1 bg-danger/20 text-danger text-xs font-medium rounded-full">
                      Closed
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-1">
                  {intern.role}
                </h3>
                <p className="text-primary-light font-medium">
                  {intern.companyName}
                </p>
              </div>

              {/* Details */}
              <div className="px-6 pb-4 space-y-3">
                <DetailRow
                  icon={<HiOutlineAcademicCap />}
                  label="Min CGPA"
                  value={intern.minCGPA}
                />
                <DetailRow
                  icon={<HiOutlineBriefcase />}
                  label="Branches"
                  value={intern.eligibleBranch?.join(", ")}
                />
                <DetailRow
                  icon={<HiOutlineCurrencyRupee />}
                  label="Stipend"
                  value={intern.stipend}
                />
                <DetailRow
                  icon={<HiOutlineCalendar />}
                  label="Deadline"
                  value={new Date(intern.deadline).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                />
              </div>

              {/* Description toggle */}
              <div className="px-6 pb-4">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId(
                      expandedId === intern._id ? null : intern._id
                    )
                  }
                  className="flex items-center gap-1 text-sm text-primary-light hover:text-primary transition-colors cursor-pointer"
                >
                  {expandedId === intern._id ? "Hide" : "View"} Description
                  {expandedId === intern._id ? (
                    <HiOutlineChevronUp />
                  ) : (
                    <HiOutlineChevronDown />
                  )}
                </button>
                {expandedId === intern._id && (
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">
                    {intern.description}
                  </p>
                )}
              </div>

              {/* Apply button */}
              <div className="px-6 pb-6">
                <button
                  onClick={() => handleApply(intern._id)}
                  disabled={
                    isDeadlinePassed(intern.deadline) ||
                    applyingId === intern._id
                  }
                  className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {applyingId === intern._id
                    ? "Applying..."
                    : isDeadlinePassed(intern.deadline)
                    ? "Deadline Passed"
                    : "Apply Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DetailRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 text-sm">
    <span className="text-text-muted text-lg">{icon}</span>
    <span className="text-text-muted">{label}:</span>
    <span className="text-text-secondary font-medium">{value}</span>
  </div>
);

export default Internships;
