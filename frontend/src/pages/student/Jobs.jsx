import React, { useEffect, useState } from 'react';
// React hooks: state + lifecycle

import axios from 'axios';
// backend API calls

import { format } from 'date-fns';
// date formatting ke liye

import { Briefcase, Calendar, CheckCircle, AlertCircle, Clock } from 'lucide-react';
// UI icons

const Jobs = () => {

  // jobs list store karne ke liye
  const [jobs, setJobs] = useState([]);

  // success/error message
  const [msg, setMsg] = useState({ type: '', text: '' });

  // kaunsa job apply ho raha hai (loading state per job)
  const [applying, setApplying] = useState(null);

  // initial loading spinner
  const [loading, setLoading] = useState(true);

  // component load hone par jobs fetch
  useEffect(() => { fetchJobs(); }, []);

  // jobs fetch karne ka function
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/student/internships'); // backend se jobs
      setJobs(res.data); // state update
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); // loading stop
    }
  };

  // apply button click hone par
  const handleApply = async (id) => {
    setApplying(id); // current job loading

    try {
      // apply API call
      await axios.post('/student/apply', { internshipId: id });

      // success message
      setMsg({ type: 'success', text: '🎉 Application submitted successfully!' });

      // UI update (job applied mark karna)
      setJobs(prev =>
        prev.map(job =>
          job._id === id ? { ...job, hasApplied: true } : job
        )
      );

    } catch (err) {
      // error message
      setMsg({ type: 'error', text: err.response?.data?.message || 'Error applying' });
    } finally {
      setApplying(null); // loading stop
      setTimeout(() => setMsg({ type: '', text: '' }), 4000); // message hide
    }
  };

  // deadline close hai ya nahi check
  const isDeadlineSoon = (deadline) => {
    const diff = (new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 3; // next 3 days
  };

  // loading screen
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

      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">Available Opportunities</h1>
        <p className="page-subtitle">
          {jobs.length} internship{jobs.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {/* Success/Error message */}
      {msg.text && (
        <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'}>
          {msg.type === 'success'
            ? <CheckCircle size={16} />
            : <AlertCircle size={16} />}
          <p className="font-medium">{msg.text}</p>
        </div>
      )}

      {/* No jobs case */}
      {jobs.length === 0 ? (
        <div className="card empty-state">
          <p>No internships available yet</p>
        </div>
      ) : (

        // jobs list
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {jobs.map(job => {

            const applied = job.hasApplied; // already applied?
            const isLoading = applying === job._id; // loading state
            const deadlineSoon = isDeadlineSoon(job.deadline); // deadline check

            return (
              <div key={job._id} className="card">

                {/* Job title + company */}
                <h2>{job.role}</h2>
                <p>{job.companyName}</p>

                {/* Status badges */}
                {applied && <span>Applied</span>}
                {!job.isEligible && <span>Not Eligible</span>}
                {deadlineSoon && <span>Closing Soon</span>}

                {/* Job details */}
                <p>Stipend: {job.stipend}</p>
                <p>CGPA: {job.minCGPA}</p>

                {/* Deadline */}
                <p>
                  Deadline: {format(new Date(job.deadline), 'dd MMM yyyy')}
                </p>

                {/* Apply Button */}
                {applied ? (
                  <button disabled>Applied</button>
                ) : (
                  <button
                    onClick={() => handleApply(job._id)}
                    disabled={!job.isEligible || isLoading}
                  >
                    {isLoading ? 'Applying...' : 'Apply Now'}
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