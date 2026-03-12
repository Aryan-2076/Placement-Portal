import { useState, useEffect } from "react";
import API, { uploadsURL } from "../services/api";
import toast from "react-hot-toast";
import {
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineAcademicCap,
  HiOutlineCode,
  HiOutlineLink,
  HiOutlineDocumentText,
  HiOutlineSave,
} from "react-icons/hi";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    rollNumber: "",
    email: "",
    phone: "",
    cgpa: "",
    branch: "",
    graduationYear: "",
    skills: "",
    linkedin: "",
    github: "",
  });
  const [resume, setResume] = useState(null);
  const [currentResume, setCurrentResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/student/profile");
        setProfile({
          name: data.name || "",
          rollNumber: data.rollNumber || "",
          email: data.email || "",
          phone: data.phone || "",
          cgpa: data.cgpa || "",
          branch: data.branch || "",
          graduationYear: data.graduationYear || "",
          skills: data.skills?.join(", ") || "",
          linkedin: data.linkedin || "",
          github: data.github || "",
        });
        setCurrentResume(data.resume || "");
      } catch (error) {
        toast.error("Failed to load profile");
      } finally {
        setFetching(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(profile).forEach((key) => {
        if (key !== "email" && key !== "rollNumber") {
          formData.append(key, profile[key]);
        }
      });
      if (resume) {
        formData.append("resume", resume);
      }

      const { data } = await API.put("/student/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Profile updated successfully!");
      if (data.student?.resume) {
        setCurrentResume(data.student.resume);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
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

  if (fetching) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">My Profile</h1>
        <p className="text-text-muted mt-1">
          Keep your profile updated — it auto-fills when you apply
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-8 shadow-xl">
          {/* Personal Info */}
          <SectionTitle icon={<HiOutlineUser />} title="Personal Information" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <InputField
              label="Full Name"
              name="name"
              value={profile.name}
              onChange={handleChange}
              required
            />
            <InputField
              label="Roll Number"
              name="rollNumber"
              value={profile.rollNumber}
              disabled
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={profile.email}
              disabled
            />
            <InputField
              label="Phone"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              icon={<HiOutlinePhone />}
            />
          </div>

          {/* Academic Info */}
          <SectionTitle
            icon={<HiOutlineAcademicCap />}
            title="Academic Details"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <InputField
              label="CGPA"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={profile.cgpa}
              onChange={handleChange}
              placeholder="e.g. 8.5"
              required
            />
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Branch <span className="text-danger">*</span>
              </label>
              <select
                name="branch"
                value={profile.branch}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              >
                <option value="">Select Branch</option>
                {branches.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <InputField
              label="Graduation Year"
              name="graduationYear"
              type="number"
              min="2020"
              max="2035"
              value={profile.graduationYear}
              onChange={handleChange}
              placeholder="e.g. 2026"
              required
            />
          </div>

          {/* Skills & Links */}
          <SectionTitle icon={<HiOutlineCode />} title="Skills & Links" />
          <div className="grid grid-cols-1 gap-5 mb-8">
            <InputField
              label="Skills (comma separated)"
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              placeholder="React, Node.js, Python, Machine Learning"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField
                label="LinkedIn"
                name="linkedin"
                value={profile.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/yourname"
                icon={<HiOutlineLink />}
              />
              <InputField
                label="GitHub"
                name="github"
                value={profile.github}
                onChange={handleChange}
                placeholder="https://github.com/yourname"
                icon={<HiOutlineLink />}
              />
            </div>
          </div>

          {/* Resume Upload */}
          <SectionTitle icon={<HiOutlineDocumentText />} title="Resume" />
          <div className="mb-8">
            {currentResume && (
              <div className="mb-3 flex items-center gap-2">
                <span className="text-sm text-text-muted">Current:</span>
                <a
                  href={`${uploadsURL}/${currentResume}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary-light hover:text-primary transition-colors underline"
                >
                  View Resume
                </a>
              </div>
            )}
            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-xl hover:border-primary/50 transition-all cursor-pointer bg-surface/50">
              <HiOutlineDocumentText className="text-3xl text-text-muted mb-2" />
              <span className="text-sm text-text-muted">
                {resume ? resume.name : "Click to upload PDF (max 5MB)"}
              </span>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setResume(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            <HiOutlineSave className="text-xl" />
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </form>
    </div>
  );
};

const SectionTitle = ({ icon, title }) => (
  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border/50">
    <span className="text-primary-light text-xl">{icon}</span>
    <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
  </div>
);

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  disabled,
  required,
  icon,
  ...rest
}) => (
  <div>
    <label className="block text-sm font-medium text-text-secondary mb-2">
      {label} {required && <span className="text-danger">*</span>}
    </label>
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-lg">
          {icon}
        </span>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`w-full ${icon ? "pl-10" : "px-4"} pr-4 py-3 bg-surface border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-60 disabled:cursor-not-allowed`}
        {...rest}
      />
    </div>
  </div>
);

export default Profile;
