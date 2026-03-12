import { useState, useEffect } from "react";
import API, { uploadsURL } from "../services/api";
import toast from "react-hot-toast";
import {
  HiOutlineUserGroup,
  HiOutlineSearch,
  HiOutlineDocumentText,
  HiOutlineFilter,
} from "react-icons/hi";

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    branch: "",
    minCGPA: "",
    skill: "",
  });

  const fetchStudents = async (queryFilters = {}) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (queryFilters.branch) params.append("branch", queryFilters.branch);
      if (queryFilters.minCGPA) params.append("minCGPA", queryFilters.minCGPA);
      if (queryFilters.skill) params.append("skill", queryFilters.skill);

      const { data } = await API.get(`/admin/students?${params.toString()}`);
      setStudents(data);
    } catch (error) {
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchStudents(filters);
  };

  const handleClear = () => {
    setFilters({ branch: "", minCGPA: "", skill: "" });
    fetchStudents({});
  };

  const branches = [
    "Computer Science",
    "Information Technology",
    "Electronics",
    "Electrical",
    "Mechanical",
    "Civil",
    "Chemical",
    "Biotechnology",
    "Other",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Student Database
        </h1>
        <p className="text-text-muted mt-1">
          Browse and filter registered students
        </p>
      </div>

      {/* Filters */}
      <form
        onSubmit={handleFilter}
        className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-6 mb-6 shadow-lg"
      >
        <div className="flex items-center gap-2 mb-4">
          <HiOutlineFilter className="text-primary-light text-xl" />
          <h2 className="font-semibold text-text-primary">Filters</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <select
            value={filters.branch}
            onChange={(e) =>
              setFilters({ ...filters, branch: e.target.value })
            }
            className="px-4 py-2.5 bg-surface border border-border rounded-xl text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          >
            <option value="">All Branches</option>
            {branches.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            placeholder="Min CGPA"
            value={filters.minCGPA}
            onChange={(e) =>
              setFilters({ ...filters, minCGPA: e.target.value })
            }
            className="px-4 py-2.5 bg-surface border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
          <div className="relative">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search skill..."
              value={filters.skill}
              onChange={(e) =>
                setFilters({ ...filters, skill: e.target.value })
              }
              className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-primary hover:bg-primary-dark text-white font-medium rounded-xl transition-colors cursor-pointer"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2.5 bg-surface border border-border text-text-secondary hover:text-text-primary rounded-xl transition-colors cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      </form>

      {/* Results */}
      {loading ? (
        <div className="min-h-[30vh] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      ) : students.length === 0 ? (
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-12 text-center">
          <HiOutlineUserGroup className="text-5xl text-text-muted mx-auto mb-4" />
          <p className="text-text-muted text-lg">No students found.</p>
        </div>
      ) : (
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-xl">
          <div className="px-6 py-3 bg-surface border-b border-border">
            <span className="text-sm text-text-muted">
              {students.length} student{students.length !== 1 && "s"} found
            </span>
          </div>

          {/* Header */}
          <div className="hidden lg:grid grid-cols-7 gap-4 px-6 py-3 bg-surface/50 border-b border-border text-sm font-medium text-text-muted">
            <span>Name</span>
            <span>Roll No.</span>
            <span>Branch</span>
            <span>CGPA</span>
            <span>Grad Year</span>
            <span>Skills</span>
            <span>Resume</span>
          </div>

          {students.map((student) => (
            <div
              key={student._id}
              className="grid grid-cols-1 lg:grid-cols-7 gap-2 lg:gap-4 px-6 py-4 border-b border-border/50 hover:bg-primary/5 transition-colors items-center"
            >
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Name:{" "}
                </span>
                <span className="font-medium text-text-primary">
                  {student.name}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Roll:{" "}
                </span>
                <span className="text-text-secondary">
                  {student.rollNumber}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Branch:{" "}
                </span>
                <span className="text-text-secondary">
                  {student.branch || "—"}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  CGPA:{" "}
                </span>
                <span className="text-text-secondary">
                  {student.cgpa || "—"}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Year:{" "}
                </span>
                <span className="text-text-secondary">
                  {student.graduationYear || "—"}
                </span>
              </div>
              <div>
                <span className="lg:hidden text-xs text-text-muted font-medium">
                  Skills:{" "}
                </span>
                <div className="flex flex-wrap gap-1">
                  {student.skills?.slice(0, 3).map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-primary/15 text-primary-light text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                  {student.skills?.length > 3 && (
                    <span className="text-xs text-text-muted">
                      +{student.skills.length - 3}
                    </span>
                  )}
                </div>
              </div>
              <div>
                {student.resume ? (
                  <a
                    href={`${uploadsURL}/${student.resume}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary-light hover:text-primary text-sm transition-colors"
                  >
                    <HiOutlineDocumentText />
                    View
                  </a>
                ) : (
                  <span className="text-text-muted text-sm">—</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
