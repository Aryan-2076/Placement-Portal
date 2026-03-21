import React, { useState } from 'react';
import axios from 'axios';

const PostJob = () => {
  const [jobData, setJobData] = useState({
    companyName: '', role: '', minCGPA: '', stipend: '', deadline: '', description: '',
  });
  const [branches, setBranches] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const allBranches = ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE'];

  const toggleBranch = (branch) => {
    setBranches(prev =>
      prev.includes(branch) ? prev.filter(b => b !== branch) : [...prev, branch]
    );
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (branches.length === 0) {
      setMsg({ type: 'error', text: 'Please select at least one eligible branch.' });
      return;
    }
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const payload = {
        ...jobData,
        minCGPA: parseFloat(jobData.minCGPA),
        eligibleBranch: branches
      };
      await axios.post('/admin/internship', payload);
      setMsg({ type: 'success', text: '✅ Internship posted successfully! Students can now apply.' });
      setJobData({ companyName: '', role: '', minCGPA: '', stipend: '', deadline: '', description: '' });
      setBranches([]);
    } catch (error) {
      setMsg({ type: 'error', text: error.response?.data?.message || '❌ Error posting internship. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold dark:text-white">Post New Opportunity</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Fill in the details below to publish an internship listing for students.</p>
      </div>

      {msg.text && (
        <div
          className={`p-4 rounded-lg border text-sm font-medium ${
            msg.type === 'success'
              ? 'bg-green-50 border-green-300 text-green-700 dark:bg-green-900/20 dark:border-green-700 dark:text-green-300'
              : 'bg-red-50 border-red-300 text-red-700 dark:bg-red-900/20 dark:border-red-700 dark:text-red-300'
          }`}
        >
          {msg.text}
        </div>
      )}

      <form onSubmit={handleCreate} className="card space-y-6">
        {/* Company & Role */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Google, Microsoft"
              value={jobData.companyName}
              onChange={e => setJobData({ ...jobData, companyName: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
              Role / Position <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., SDE Intern, Data Analyst"
              value={jobData.role}
              onChange={e => setJobData({ ...jobData, role: e.target.value })}
              required
            />
          </div>
        </div>

        {/* CGPA & Stipend */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
              Minimum CGPA Required <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="10"
              className="input-field"
              placeholder="e.g., 7.5"
              value={jobData.minCGPA}
              onChange={e => setJobData({ ...jobData, minCGPA: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
              Stipend Details <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., ₹50,000/month or Negotiable"
              value={jobData.stipend}
              onChange={e => setJobData({ ...jobData, stipend: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Eligible Branches */}
        <div>
          <label className="block text-sm font-semibold mb-2 dark:text-gray-300">
            Eligible Branches <span className="text-red-500">*</span>
            {branches.length > 0 && (
              <span className="ml-2 text-xs font-normal text-primary">({branches.join(', ')} selected)</span>
            )}
          </label>
          <div className="flex flex-wrap gap-3">
            {allBranches.map(branch => (
              <button
                type="button"
                key={branch}
                onClick={() => toggleBranch(branch)}
                className={`px-4 py-2 rounded-md font-semibold text-sm transition-all border-2 ${
                  branches.includes(branch)
                    ? 'bg-primary text-white border-primary shadow-sm scale-105'
                    : 'bg-transparent text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary'
                }`}
              >
                {branches.includes(branch) ? '✓ ' : ''}{branch}
              </button>
            ))}
          </div>
          {branches.length === 0 && (
            <p className="text-xs text-gray-400 mt-2">Click to select eligible branches for this internship.</p>
          )}
        </div>

        {/* Deadline */}
        <div>
          <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
            Application Deadline <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            className="input-field"
            value={jobData.deadline}
            onChange={e => setJobData({ ...jobData, deadline: e.target.value })}
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold mb-1 dark:text-gray-300">
            Job Description & Requirements <span className="text-red-500">*</span>
          </label>
          <textarea
            className="input-field"
            rows="5"
            placeholder="Describe the role, responsibilities, required skills, etc."
            value={jobData.description}
            onChange={e => setJobData({ ...jobData, description: e.target.value })}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary py-3 text-lg mt-2 font-semibold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Posting...
            </>
          ) : (
            '📢 Post Internship'
          )}
        </button>
      </form>
    </div>
  );
};

export default PostJob;
