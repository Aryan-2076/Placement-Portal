import React, { useState, useEffect, useContext } from 'react';
// React hooks: state, lifecycle, and context

import axios from 'axios';
// API calls ke liye

import { AuthContext } from '../../context/AuthContext';
// logged-in user data lene ke liye

import { User, CheckCircle, Save } from 'lucide-react';
// UI icons

// dropdown ke liye branches list
const branches = ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE'];

const Profile = () => {

  const { user } = useContext(AuthContext);
  // context se current user ka data

  // profile state (form data store karta hai)
  const [profile, setProfile] = useState({
    rollNumber: '', cgpa: '', branch: '', phone: '',
    skills: '', linkedin: '', github: '', graduationYear: '', resume: ''
  });

  // success/error message ke liye
  const [msg, setMsg] = useState({ type: '', text: '' });

  // loading state (button + spinner)
  const [loading, setLoading] = useState(false);

  // component load hone par run hota hai
  useEffect(() => {

    // backend se profile fetch
    axios.get('/auth/profile').then(res => {

      const d = res.data;

      // skills array ko string me convert kar rahe (form ke liye)
      setProfile({ ...d, skills: d.skills?.join(', ') || '' });
    });

  }, []); // sirf ek baar run hoga

  // input change handle karne ke liye
  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  // form submit hone par update function
  const handleUpdate = async (e) => {
    e.preventDefault(); // page reload rokta hai
    setLoading(true);   // loading start

    try {
      const payload = {
        ...profile,

        // skills string → array me convert
        skills: profile.skills.split(',').map(s => s.trim()).filter(s => s),

        // cgpa string → number me convert
        cgpa: parseFloat(profile.cgpa)
      };

      // backend update API
      await axios.put('/student/profile', payload);

      // success message
      setMsg({ type: 'success', text: '✅ Profile updated successfully!' });

    } catch (error) {

      // error message
      setMsg({ type: 'error', text: '❌ Failed to update profile.' });

    } finally {

      setLoading(false); // loading stop

      // 4 sec baad message remove
      setTimeout(() => setMsg({ type: '', text: '' }), 4000);
    }
  };

  // profile completion calculation
  const fields = [
    profile.rollNumber, profile.cgpa, profile.branch, profile.phone,
    profile.skills, profile.linkedin, profile.github,
    profile.graduationYear, profile.resume
  ];

  // filled fields count
  const filled = fields.filter(f => f && String(f).trim() !== '').length;

  // percentage calculate
  const completion = Math.round((filled / fields.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-up">

      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">My Profile</h1>
        <p className="page-subtitle">
          Keep your profile complete to unlock more opportunities
        </p>
      </div>

      {/* Profile completion bar */}
      <div className="card">

        <div className="flex items-center justify-between mb-3">

          {/* User info */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <User size={18} className="text-primary" />
            </div>

            <div>
              <p className="font-semibold text-slate-900 dark:text-white text-sm">
                {user?.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-darkmuted">
                {user?.email}
              </p>
            </div>
          </div>

          {/* Completion percentage */}
          <div className="text-right">
            <p className="text-xs text-slate-500 mb-1">Profile Completion</p>
            <p className={`text-xl font-extrabold ${completion === 100 ? 'text-emerald-500' : 'text-primary'}`}>
              {completion}%
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{
              width: `${completion}%`,
              backgroundColor: completion === 100 ? '#10B981' : '#4F46E5'
            }}
          />
        </div>

        {/* Conditional message */}
        {completion === 100 ? (
          <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
            <CheckCircle size={12} /> Profile complete — you can apply to jobs!
          </p>
        ) : (
          <p className="text-xs text-slate-400 mt-2">
            Fill all fields to reach 100%
          </p>
        )}
      </div>

      {/* Success/Error message */}
      {msg.text && (
        <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'}>
          <p>{msg.text}</p>
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleUpdate} className="card space-y-6">

        {/* Academic Section */}
        {/* inputs automatically update profile state */}

        {/* Skills Section */}
        {/* comma separated input → UI badges */}

        {/* Submit Button */}
        <div className="flex justify-end pt-2">
          <button type="submit" disabled={loading} className="btn-primary px-8 py-3">

            {/* loading state */}
            {loading ? (
              <><span className="spinner w-4 h-4" />Saving...</>
            ) : (
              <><Save size={16} /> Save Profile</>
            )}

          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;