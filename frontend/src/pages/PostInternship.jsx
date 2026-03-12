import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import {
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineCurrencyRupee,
  HiOutlineCalendar,
  HiOutlineDocumentText,
} from "react-icons/hi";

const PostInternship = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    role: "",
    minCGPA: "",
    eligibleBranch: "",
    stipend: "",
    deadline: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/internships", formData);
      toast.success("Internship posted successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post internship");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Post New Internship
        </h1>
        <p className="text-text-muted mt-1">
          Create a new placement opportunity for students
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-8 shadow-xl space-y-6">
          {/* Company & Role */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              label="Company Name"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="e.g. Google"
              icon={<HiOutlineBriefcase />}
              required
            />
            <FormField
              label="Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g. SDE Intern"
              icon={<HiOutlineBriefcase />}
              required
            />
          </div>

          {/* CGPA & Branch */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              label="Minimum CGPA"
              name="minCGPA"
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={formData.minCGPA}
              onChange={handleChange}
              placeholder="e.g. 7.0"
              icon={<HiOutlineAcademicCap />}
              required
            />
            <FormField
              label="Eligible Branches (comma separated)"
              name="eligibleBranch"
              value={formData.eligibleBranch}
              onChange={handleChange}
              placeholder="Computer Science, IT, Electronics or All"
              required
            />
          </div>

          {/* Stipend & Deadline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              label="Stipend"
              name="stipend"
              value={formData.stipend}
              onChange={handleChange}
              placeholder="e.g. ₹50,000/month"
              icon={<HiOutlineCurrencyRupee />}
              required
            />
            <FormField
              label="Application Deadline"
              name="deadline"
              type="date"
              value={formData.deadline}
              onChange={handleChange}
              icon={<HiOutlineCalendar />}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <HiOutlineDocumentText className="text-lg" />
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Describe the internship role, responsibilities, requirements..."
              className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Posting..." : "Post Internship"}
          </button>
        </div>
      </form>
    </div>
  );
};

const FormField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  required,
  ...rest
}) => (
  <div>
    <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
      {...rest}
    />
  </div>
);

export default PostInternship;
