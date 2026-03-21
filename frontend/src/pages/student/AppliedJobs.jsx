import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { FileText } from 'lucide-react';

const statusMap = {
  Pending:    { cls: 'badge-blue',   label: '⏳ Pending' },
  Shortlisted:{ cls: 'badge-yellow', label: '⚡ Shortlisted' },
  Selected:   { cls: 'badge-green',  label: '✅ Selected' },
  Rejected:   { cls: 'badge-red',    label: '❌ Rejected' },
};

const AppliedJobs = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/student/applications')
      .then(res => setApplications(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <span className="spinner w-8 h-8 border-primary text-primary" />
    </div>
  );

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="page-header">
        <h1 className="page-title">My Applications</h1>
        <p className="page-subtitle">Track the status of all your internship applications</p>
      </div>

      {applications.length === 0 ? (
        <div className="card empty-state">
          <p className="empty-state-icon">📄</p>
          <p className="empty-state-title">No applications yet</p>
          <p className="empty-state-desc">Apply to internships from the Job Listings page.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table-base">
            <thead className="table-head">
              <tr>
                <th className="table-th">Company</th>
                <th className="table-th">Role</th>
                <th className="table-th">Applied On</th>
                <th className="table-th">Status</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {applications.map(app => {
                const s = statusMap[app.status] || { cls: 'badge-gray', label: app.status };
                return (
                  <tr key={app._id} className="table-row">
                    <td className="table-td font-semibold text-slate-900 dark:text-white">
                      {app.internshipId?.companyName || 'N/A'}
                    </td>
                    <td className="table-td text-slate-600 dark:text-slate-300">
                      {app.internshipId?.role || 'N/A'}
                    </td>
                    <td className="table-td text-slate-500 dark:text-darkmuted">
                      {app.appliedAt ? format(new Date(app.appliedAt), 'MMM dd, yyyy') : '—'}
                    </td>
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
