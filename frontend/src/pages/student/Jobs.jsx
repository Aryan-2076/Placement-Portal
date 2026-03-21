import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { Briefcase, Calendar, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [applying, setApplying] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchJobs(); }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/student/internships');
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (id) => {
    setApplying(id);
    try {
      await axios.post('/student/apply', { internshipId: id });
      setMsg({ type: 'success', text: '🎉 Application submitted successfully!' });
      setJobs(prev => prev.map(job => job._id === id ? { ...job, hasApplied: true } : job));
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Error applying' });
    } finally {
      setApplying(null);
      setTimeout(() => setMsg({ type: '', text: '' }), 4000);
    }
  };

  const isDeadlineSoon = (deadline) => {
    const diff = (new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 3;
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center space-y-3">
        <span className="spinner w-8 h-8 border-primary text-primary" />
        <p className="text-slate-400 text-sm">Loading opportunities...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-7 animate-slide-up">
      <div className="page-header">
        <h1 className="page-title">Available Opportunities</h1>
        <p className="page-subtitle">{jobs.length} internship{jobs.length !== 1 ? 's' : ''} available — apply with one click</p>
      </div>

      {msg.text && (
        <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'}>
          {msg.type === 'success' ? <CheckCircle size={16} className="shrink-0" /> : <AlertCircle size={16} className="shrink-0" />}
          <p className="font-medium">{msg.text}</p>
        </div>
      )}

      {jobs.length === 0 ? (
        <div className="card empty-state">
          <p className="empty-state-icon">📋</p>
          <p className="empty-state-title">No internships available yet</p>
          <p className="empty-state-desc">Check back later for new opportunities.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {jobs.map(job => {
            const applied = job.hasApplied;
            const isLoading = applying === job._id;
            const deadlineSoon = isDeadlineSoon(job.deadline);

            return (
              <div
                key={job._id}
                className={`card flex flex-col justify-between hover:shadow-soft transition-all duration-200 ${applied ? 'border-emerald-200 dark:border-emerald-800/50' : ''}`}
              >
                {/* Top badges */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h2 className="font-bold text-slate-900 dark:text-white text-lg leading-tight capitalize">{job.role}</h2>
                    <p className="text-primary font-semibold text-sm">{job.companyName}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {applied && <span className="badge-green"><CheckCircle size={11} /> Applied</span>}
                    {!applied && !job.isEligible && <span className="badge-red">Not Eligible</span>}
                    {deadlineSoon && !applied && <span className="badge-yellow"><Clock size={11} /> Closing soon</span>}
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm mb-4">
                  <div>
                    <p className="text-xs text-slate-400 dark:text-darkmuted">Stipend</p>
                    <p className="font-semibold text-slate-700 dark:text-slate-200">{job.stipend}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 dark:text-darkmuted">Min CGPA</p>
                    <p className="font-semibold text-slate-700 dark:text-slate-200">{job.minCGPA}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-slate-400 dark:text-darkmuted">Eligible Branches</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {job.eligibleBranch.map(b => <span key={b} className="badge-gray text-xs">{b}</span>)}
                    </div>
                  </div>
                  <div className="col-span-2 flex items-center gap-1.5 text-sm">
                    <Calendar size={13} className="text-slate-400" />
                    <span className="text-slate-500 dark:text-darkmuted">Deadline: </span>
                    <span className={`font-semibold ${deadlineSoon ? 'text-danger' : 'text-slate-700 dark:text-slate-200'}`}>
                      {format(new Date(job.deadline), 'dd MMM yyyy')}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-500 dark:text-darkmuted line-clamp-2 mb-4">{job.description}</p>

                {/* Ineligibility reason */}
                {!job.isEligible && !applied && (
                  <p className="text-xs text-danger mb-3 flex items-center gap-1">
                    <AlertCircle size={12} /> {job.reason}
                  </p>
                )}

                {/* Action button */}
                {applied ? (
                  <button disabled className="btn w-full py-2.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 cursor-default">
                    <CheckCircle size={15} /> Applied
                  </button>
                ) : (
                  <button
                    onClick={() => handleApply(job._id)}
                    disabled={!job.isEligible || isLoading}
                    className={`btn w-full py-2.5 ${job.isEligible ? 'btn-primary' : 'bg-slate-100 dark:bg-slate-700/50 text-slate-400 cursor-not-allowed'}`}
                  >
                    {isLoading ? (
                      <><span className="spinner w-4 h-4" /> Applying...</>
                    ) : job.isEligible ? (
                      <><Briefcase size={15} /> Apply Now</>
                    ) : 'Not Eligible'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Jobs;
