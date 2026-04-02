import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, Briefcase, ClipboardList, Trophy, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

// Reusable component for displaying stats (icon + label + value)
const StatCard = ({ icon, label, value, color, bg }) => (
  <div className="card flex items-center gap-4 hover:shadow-soft transition-all duration-200">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${bg}`}>
      <span className={color}>{icon}</span>
    </div>
    <div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  </div>
);

// Colors used in bar chart
const barColors = ['#94A3B8', '#F59E0B', '#10B981', '#EF4444'];

const AdminDashboard = () => {
  // State to store dashboard data from backend
  const [stats, setStats] = useState(null);

  // Fetch data when component mounts
  useEffect(() => {
    axios.get('/admin/dashboard').then(res => setStats(res.data));
  }, []);

  // Show loading UI until data is fetched
  if (!stats) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center space-y-3">
        <span className="spinner w-8 h-8 border-primary text-primary" />
        <p className="text-slate-400 text-sm">Loading dashboard...</p>
      </div>
    </div>
  );

  // Calculate pending applications dynamically
  const pending = stats.totalApplications - (stats.selected + stats.rejected + stats.shortlisted);

  // Prepare data for chart visualization
  const chartData = [
    { name: 'Pending', count: Math.max(0, pending), color: '#94A3B8' },
    { name: 'Shortlisted', count: stats.shortlisted, color: '#F59E0B' },
    { name: 'Selected', count: stats.selected, color: '#10B981' },
    { name: 'Rejected', count: stats.rejected, color: '#EF4444' },
  ];

  return (
    <div className="space-y-8 animate-slide-up">

      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Overview of placement activity and student pipeline</p>
      </div>

      {/* Stat Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard icon={<Users size={22} />} label="Total Students" value={stats.totalStudents} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-900/20" />
        <StatCard icon={<Briefcase size={22} />} label="Internships Posted" value={stats.totalInternships} color="text-violet-600" bg="bg-violet-50 dark:bg-violet-900/20" />
        <StatCard icon={<ClipboardList size={22} />} label="Total Applications" value={stats.totalApplications} color="text-indigo-600" bg="bg-indigo-50 dark:bg-indigo-900/20" />
        <StatCard icon={<Trophy size={22} />} label="Students Placed" value={stats.selected} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-900/20" />
      </div>

      {/* Chart + Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Bar Chart */}
        <div className="card lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={18} className="text-primary" />
            <h2 className="font-bold text-slate-900 dark:text-white">Application Pipeline</h2>
          </div>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>

              {/* Grid lines */}
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />

              {/* X-axis (categories) */}
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />

              {/* Y-axis (values) */}
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />

              {/* Tooltip on hover */}
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 13 }}
                cursor={{ fill: 'rgba(79,70,229,0.05)' }}
              />

              {/* Bar graph */}
              <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={60}>
                {chartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>

            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Breakdown Section */}
        <div className="card flex flex-col justify-between">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4">Status Breakdown</h2>

          {/* Progress bars */}
          <div className="space-y-4 flex-1">
            {chartData.map(item => (
              <div key={item.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-600 dark:text-slate-300">{item.name}</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-white">{item.count}</span>
                </div>

                {/* Progress bar */}
                <div className="progress-bar-bg">
                  <div
                    className="h-2 rounded-full transition-all duration-700"
                    style={{
                      width: stats.totalApplications > 0
                        ? `${Math.round((item.count / stats.totalApplications) * 100)}%`
                        : '0%',
                      backgroundColor: item.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Placement Rate */}
          <div className="mt-6 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-center">
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Placement Rate</p>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {stats.totalApplications > 0
                ? Math.round((stats.selected / stats.totalApplications) * 100)
                : 0}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
// //admindashboard file mein backend se stats fetch karke charts progress bar pending application
// total student placed recharts react ki charting library hai jo use hua hai charts bar prepare krne ke liye
// recharts because react friendly and built in feature ache hai