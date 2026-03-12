import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import {
  HiOutlineBriefcase,
  HiOutlineClipboardList,
  HiOutlineUser,
  HiOutlineAcademicCap,
  HiOutlineCheckCircle,
  HiOutlineClock,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalInternships: 0,
    myApplications: 0,
    pending: 0,
    shortlisted: 0,
  });
  const [recentInternships, setRecentInternships] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [internshipsRes, applicationsRes] = await Promise.all([
          API.get("/internships"),
          API.get("/applications/my"),
        ]);

        const apps = applicationsRes.data;
        setStats({
          totalInternships: internshipsRes.data.length,
          myApplications: apps.length,
          pending: apps.filter((a) => a.status === "pending").length,
          shortlisted: apps.filter((a) => a.status === "shortlisted").length,
        });
        setRecentInternships(internshipsRes.data.slice(0, 3));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    {
      label: "Open Positions",
      value: stats.totalInternships,
      icon: <HiOutlineBriefcase />,
      color: "from-primary to-primary-dark",
      shadow: "shadow-primary/20",
    },
    {
      label: "My Applications",
      value: stats.myApplications,
      icon: <HiOutlineClipboardList />,
      color: "from-accent to-accent-dark",
      shadow: "shadow-accent/20",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: <HiOutlineClock />,
      color: "from-warning to-orange-600",
      shadow: "shadow-warning/20",
    },
    {
      label: "Shortlisted",
      value: stats.shortlisted,
      icon: <HiOutlineCheckCircle />,
      color: "from-success to-emerald-600",
      shadow: "shadow-success/20",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Welcome back,{" "}
          <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
            {user?.name}
          </span>
        </h1>
        <p className="text-text-muted mt-1">
          Here's your placement dashboard overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {statCards.map((card, i) => (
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

      {/* Quick Actions + Recent Internships */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              to="/profile"
              className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-primary/10 border border-transparent hover:border-primary/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <HiOutlineUser className="text-xl" />
              </div>
              <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                Update Profile
              </span>
            </Link>
            <Link
              to="/internships"
              className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-accent/10 border border-transparent hover:border-accent/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                <HiOutlineBriefcase className="text-xl" />
              </div>
              <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                Browse Internships
              </span>
            </Link>
            <Link
              to="/my-applications"
              className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-success/10 border border-transparent hover:border-success/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center text-success group-hover:bg-success group-hover:text-white transition-all">
                <HiOutlineClipboardList className="text-xl" />
              </div>
              <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                My Applications
              </span>
            </Link>
          </div>
        </div>

        {/* Recent Internships */}
        <div className="lg:col-span-2 bg-surface-card backdrop-blur-xl border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-text-primary">
              Latest Opportunities
            </h2>
            <Link
              to="/internships"
              className="text-sm text-primary-light hover:text-primary transition-colors"
            >
              View All →
            </Link>
          </div>
          {recentInternships.length === 0 ? (
            <p className="text-text-muted text-center py-8">
              No internships posted yet.
            </p>
          ) : (
            <div className="space-y-3">
              {recentInternships.map((intern) => (
                <div
                  key={intern._id}
                  className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border/50 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/30 to-accent/30 rounded-lg flex items-center justify-center">
                      <HiOutlineAcademicCap className="text-primary-light text-lg" />
                    </div>
                    <div>
                      <p className="font-medium text-text-primary">
                        {intern.role}
                      </p>
                      <p className="text-sm text-text-muted">
                        {intern.companyName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-accent">
                      {intern.stipend}
                    </p>
                    <p className="text-xs text-text-muted">
                      Min CGPA: {intern.minCGPA}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
