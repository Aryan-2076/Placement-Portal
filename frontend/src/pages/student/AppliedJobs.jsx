import React, { useEffect, useState } from 'react';
import axios from 'axios'; // used to call backend API
import { format } from 'date-fns'; // used to format date
import { FileText } from 'lucide-react'; // icon (not used here but can be used for UI)

// Mapping application status → UI styles + labels
const statusMap = {
  Pending: { cls: 'badge-blue', label: '⏳ Pending' },
  Shortlisted: { cls: 'badge-yellow', label: '⚡ Shortlisted' },
  Selected: { cls: 'badge-green', label: '✅ Selected' },
  Rejected: { cls: 'badge-red', label: '❌ Rejected' },
};

const AppliedJobs = () => {

  // State to store applications data
  const [applications, setApplications] = useState([]);

  // State for loading spinner
  const [loading, setLoading] = useState(true);

  // Runs once when component loads
  useEffect(() => {

    // API call to get all applied jobs of student
    axios.get('/student/applications')
      .then(res => setApplications(res.data)) // store data in state
      .finally(() => setLoading(false)); // stop loading after API completes

  }, []); // empty dependency → runs only once

  // Show spinner while data is loading
  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <span className="spinner w-8 h-8 border-primary text-primary" />
    </div>
  );

  return (
    <div className="space-y-6 animate-slide-up">

      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">My Applications</h1>
        <p className="page-subtitle">
          Track the status of all your internship applications
        </p>
      </div>

      {/* If no applications → show empty state */}
      {applications.length === 0 ? (
        <div className="card empty-state">
          <p className="empty-state-icon">📄</p>
          <p className="empty-state-title">No applications yet</p>
          <p className="empty-state-desc">
            Apply to internships from the Job Listings page.
          </p>
        </div>
      ) : (

        // Table showing all applications
        <div className="table-wrapper">
          <table className="table-base">

            {/* Table Header */}
            <thead className="table-head">
              <tr>
                <th className="table-th">Company</th>
                <th className="table-th">Role</th>
                <th className="table-th">Applied On</th>
                <th className="table-th">Status</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="table-body">

              {/* Loop through applications */}
              {applications.map(app => {

                // Get status style from statusMap
                const s = statusMap[app.status] || {
                  cls: 'badge-gray',
                  label: app.status
                };

                return (
                  <tr key={app._id} className="table-row">

                    {/* Company Name */}
                    <td className="table-td font-semibold text-slate-900 dark:text-white">
                      {app.internshipId?.companyName || 'N/A'}
                    </td>

                    {/* Role */}
                    <td className="table-td text-slate-600 dark:text-slate-300">
                      {app.internshipId?.role || 'N/A'}
                    </td>

                    {/* Applied Date */}
                    <td className="table-td text-slate-500 dark:text-darkmuted">
                      {app.appliedAt
                        ? format(new Date(app.appliedAt), 'MMM dd, yyyy') // format date
                        : '—'}
                    </td>

                    {/* Status Badge */}
                    <td className="table-td">
                      <span className={s.cls}>{s.label}</span>
                    </td>

                  </tr>
                );
              })}

            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AppliedJobs;