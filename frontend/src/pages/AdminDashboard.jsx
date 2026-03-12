import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import { Link } from "react-router-dom";
import {
  HiOutlineBriefcase,
  HiOutlineUserGroup,
  HiOutlineClipboardList,
  HiOutlinePlusCircle,
  HiOutlineCheckCircle,
  HiOutlineClock,
} from "react-icons/hi";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalInternships: 0,
    totalStudents: 0,
    totalApplications: 0,
    pendingApps: 0,
    shortlistedApps: 0,
    selectedApps: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [internshipsRes, studentsRes, applicationsRes] =
          await Promise.all([
            API.get("/internships"),
            API.get("/admin/students"),
            API.get("/applications/all"),
          ]);

        const apps = applicationsRes.data;
        setStats({
          totalInternships: internshipsRes.data.length,
          totalStudents: studentsRes.data.length,
          totalApplications: apps.length,
          pendingApps: apps.filter((a) => a.status === "pending").length,
          shortlistedApps: apps.filter((a) => a.status === "shortlisted")
            .length,
          selectedApps: apps.filter((a) => a.status === "selected").length,
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      label: "Internships Posted",
      value: stats.totalInternships,
      icon: <HiOutlineBriefcase />,
      color: "from-primary to-primary-dark",
      shadow: "shadow-primary/20",
    },
    {
      label: "Registered Students",
      value: stats.totalStudents,
      icon: <HiOutlineUserGroup />,
      color: "from-accent to-accent-dark",
      shadow: "shadow-accent/20",
    },
    {
      label: "Total Applications",
      value: stats.totalApplications,
      icon: <HiOutlineClipboardList />,
      color: "from-warning to-orange-600",
      shadow: "shadow-warning/20",
    },
    {
      label: "Pending Review",
      value: stats.pendingApps,
      icon: <HiOutlineClock />,
      color: "from-rose-500 to-red-600",
      shadow: "shadow-rose-500/20",
    },
    {
      label: "Shortlisted",
      value: stats.shortlistedApps,
      icon: <HiOutlineCheckCircle />,
      color: "from-blue-500 to-blue-600",
      shadow: "shadow-blue-500/20",
    },
    {
      label: "Selected",
      value: stats.selectedApps,
      icon: <HiOutlineCheckCircle />,
      color: "from-success to-emerald-600",
      shadow: "shadow-success/20",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Admin Dashboard
        </h1>
        <p className="text-text-muted mt-1">
          Welcome back, {user?.name} — manage your placement portal
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-6 shadow-lg ${card.shadow} hover:scale-[1.02] transition-transform`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-muted text-sm">{card.label}</p>
                <p className="text-3xl font-bold text-text-primary mt-1">
                  {card.value}
                </p>
              </div>
              <div
                className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg`}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-text-primary mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/admin/post-internship"
            className="flex items-center gap-3 p-4 rounded-xl bg-surface hover:bg-primary/10 border border-transparent hover:border-primary/30 transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
              <HiOutlinePlusCircle className="text-xl" />
            </div>
            <span className="text-text-secondary group-hover:text-text-primary transition-colors font-medium">
              Post Internship
            </span>
          </Link>
          <Link
            to="/admin/applicants"
            className="flex items-center gap-3 p-4 rounded-xl bg-surface hover:bg-accent/10 border border-transparent hover:border-accent/30 transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
              <HiOutlineClipboardList className="text-xl" />
            </div>
            <span className="text-text-secondary group-hover:text-text-primary transition-colors font-medium">
              View Applicants
            </span>
          </Link>
          <Link
            to="/admin/students"
            className="flex items-center gap-3 p-4 rounded-xl bg-surface hover:bg-success/10 border border-transparent hover:border-success/30 transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center text-success group-hover:bg-success group-hover:text-white transition-all">
              <HiOutlineUserGroup className="text-xl" />
            </div>
            <span className="text-text-secondary group-hover:text-text-primary transition-colors font-medium">
              Manage Students
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
