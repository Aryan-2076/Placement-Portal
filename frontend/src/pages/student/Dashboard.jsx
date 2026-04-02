import React, { useEffect, useState, useContext } from 'react';
// React + hooks (state, lifecycle, context)

import axios from 'axios';
// used to call backend APIs

import { AuthContext } from '../../context/AuthContext';
// global auth context to get logged-in user

import { FileText, Zap, Trophy, Clock, TrendingUp } from 'lucide-react';
// icons for UI

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
// chart library for visualizing data

const COLORS = ['#94A3B8', '#10B981', '#EF4444', '#F59E0B'];
// colors used in pie chart

// Reusable component for dashboard cards
const StatCard = ({ icon, label, value, color, bg, subtitle }) => (
  <div className="card flex items-center gap-4 hover:shadow-soft transition-all duration-200">

    {/* Icon container */}
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${bg}`}>
      <span className={color}>{icon}</span>
    </div>

    {/* Text content */}
    <div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="text-xs text-slate-400 dark:text-darkmuted mt-0.5">
          {subtitle}
        </p>
      )}
    </div>
  </div>
);

const StudentDashboard = () => {

  // Get logged-in user from context
  const { user } = useContext(AuthContext);

  // State to store dashboard analytics data
  const [data, setData] = useState(null);

  // Runs when component loads
  useEffect(() => {

    // API call to fetch student analytics
    axios.get('/student/analytics')
      .then(res => setData(res.data)); // store response in state

  }, []); // empty dependency → run once

  // Show loading UI until data is fetched
  if (!data) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center space-y-3">
        <span className="spinner w-8 h-8 border-primary text-primary" />
        <p className="text-slate-400 text-sm">Loading dashboard...</p>
      </div>
    </div>
  );

  // Prepare data for pie chart
  const chartData = [
    { name: 'Pending', value: data.pending },
    { name: 'Selected', value: data.selected },
    { name: 'Rejected', value: data.rejected },
    { name: 'Shortlisted', value: data.shortlisted },
  ].filter(d => d.value > 0); // remove zero values

  return (
    <div className="space-y-8 animate-slide-up">

      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">
          Welcome back, {user?.name?.split(' ')[0]} 👋
          {/* shows first name of user */}
        </h1>
        <p className="page-subtitle">
          Here's your placement activity at a glance
        </p>
      </div>

      {/* Stat Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* Total Applications */}
        <StatCard
          icon={<FileText size={22} />}
          label="Applied"
          value={data.totalApplications}
          color="text-indigo-600"
          bg="bg-indigo-50 dark:bg-indigo-900/20"
        />

        {/* Shortlisted */}
        <StatCard
          icon={<Zap size={22} />}
          label="Shortlisted"
          value={data.shortlisted}
          subtitle="Awaiting interview"
          color="text-amber-600"
          bg="bg-amber-50 dark:bg-amber-900/20"
        />

        {/* Selected */}
        <StatCard
          icon={<Trophy size={22} />}
          label="Selected"
          value={data.selected}
          subtitle="Congratulations! 🎉"
          color="text-emerald-600"
          bg="bg-emerald-50 dark:bg-emerald-900/20"
        />

        {/* Success Rate */}
        <StatCard
          icon={<TrendingUp size={22} />}
          label="Success Rate"
          value={`${data.successRate}%`}
          color="text-violet-600"
          bg="bg-violet-50 dark:bg-violet-900/20"
        />
      </div>

      {/* Chart + Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Pie Chart Card */}
        <div className="card lg:col-span-2 flex flex-col">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4">
            Application Status
          </h2>

          {/* If no applications */}
          {data.totalApplications === 0 ? (
            <div className="empty-state flex-1 flex flex-col items-center justify-center">
              <p className="empty-state-icon">📋</p>
              <p className="empty-state-title">No applications yet</p>
              <p className="empty-state-desc">
                Start applying to see your stats here.
              </p>
            </div>
          ) : (

            // Pie chart visualization
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                  <Pie
                    data={chartData}
                    cx="50%" cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {/* Assign colors */}
                    {chartData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>

                  {/* Tooltip on hover */}
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', fontSize: 13 }} />

                  {/* Legend */}
                  <Legend wrapperStyle={{ fontSize: 12 }} />

                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Activity Summary */}
        <div className="card lg:col-span-3">
          <h2 className="font-bold text-slate-900 dark:text-white mb-5">
            Activity Summary
          </h2>

          <div className="space-y-4">

            {/* Loop through status types */}
            {[
              { label: 'Pending Review', value: data.pending, color: '#94A3B8' },
              { label: 'Shortlisted — Await Interview', value: data.shortlisted, color: '#F59E0B' },
              { label: 'Selected', value: data.selected, color: '#10B981' },
              { label: 'Rejected', value: data.rejected, color: '#EF4444' },
            ].map(item => (

              <div key={item.label}>

                {/* Label + Value */}
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    {item.label}
                  </span>
                  <span className="text-sm font-bold text-slate-800 dark:text-white">
                    {item.value}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="progress-bar-bg">
                  <div
                    className="h-2 rounded-full transition-all duration-700"
                    style={{
                      width: data.totalApplications > 0
                        ? `${Math.round((item.value / data.totalApplications) * 100)}%`
                        : '0%',
                      backgroundColor: item.color
                    }}
                  />
                </div>

              </div>
            ))}
          </div>

          {/* Extra message if no applications */}
          {data.totalApplications === 0 && (
            <div className="mt-6 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-center">
              <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                🚀 Head to <strong>Job Listings</strong> to apply for internships!
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;