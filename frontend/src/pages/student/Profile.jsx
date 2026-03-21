import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { User, CheckCircle, Save } from 'lucide-react';

const branches = ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE'];

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState({
    rollNumber: '', cgpa: '', branch: '', phone: '',
    skills: '', linkedin: '', github: '', graduationYear: '', resume: ''
  });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get('/auth/profile').then(res => {
      const d = res.data;
      setProfile({ ...d, skills: d.skills?.join(', ') || '' });
    });
  }, []);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...profile,
        skills: profile.skills.split(',').map(s => s.trim()).filter(s => s),
        cgpa: parseFloat(profile.cgpa)
      };
      await axios.put('/student/profile', payload);
      setMsg({ type: 'success', text: '✅ Profile updated successfully!' });
    } catch (error) {
      setMsg({ type: 'error', text: '❌ Failed to update profile.' });
    } finally {
      setLoading(false);
      setTimeout(() => setMsg({ type: '', text: '' }), 4000);
    }
  };

  // Completion calculation
  const fields = [profile.rollNumber, profile.cgpa, profile.branch, profile.phone, profile.skills, profile.linkedin, profile.github, profile.graduationYear, profile.resume];
  const filled = fields.filter(f => f && String(f).trim() !== '').length;
  const completion = Math.round((filled / fields.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-up">
      <div className="page-header">
        <h1 className="page-title">My Profile</h1>
        <p className="page-subtitle">Keep your profile complete to unlock more opportunities</p>
      </div>

      {/* Profile completion bar */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <User size={18} className="text-primary" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white text-sm">{user?.name}</p>
              <p className="text-xs text-slate-500 dark:text-darkmuted">{user?.email}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 dark:text-darkmuted mb-1">Profile Completion</p>
            <p className={`text-xl font-extrabold ${completion === 100 ? 'text-emerald-500' : 'text-primary'}`}>{completion}%</p>
          </div>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${completion}%`, backgroundColor: completion === 100 ? '#10B981' : '#4F46E5' }}
          />
        </div>
        {completion === 100 ? (
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1">
            <CheckCircle size={12} /> Profile complete — you can apply to jobs!
          </p>
        ) : (
          <p className="text-xs text-slate-400 mt-2">
            Fill all fields to reach 100% and unlock 1-click applications.
          </p>
        )}
      </div>

      {msg.text && (
        <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'}>
          <p>{msg.text}</p>
        </div>
      )}

      <form onSubmit={handleUpdate} className="card space-y-6">
        {/* Academic Info */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-darkborder">
            🎓 Academic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Roll Number <span className="text-danger">*</span></label>
              <input type="text" name="rollNumber" value={profile.rollNumber || ''} onChange={handleChange} className="input-field" placeholder="e.g. 2021CSE0001" required />
            </div>
            <div>
              <label className="form-label">CGPA <span className="text-danger">*</span></label>
              <input type="number" step="0.01" min="0" max="10" name="cgpa" value={profile.cgpa || ''} onChange={handleChange} className="input-field" placeholder="e.g. 8.5" required />
            </div>
            <div>
              <label className="form-label">Branch <span className="text-danger">*</span></label>
              <select name="branch" value={profile.branch || ''} onChange={handleChange} className="input-field" required>
                <option value="">Select Branch</option>
                {branches.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Graduation Year <span className="text-danger">*</span></label>
              <input type="number" name="graduationYear" value={profile.graduationYear || ''} onChange={handleChange} className="input-field" placeholder="e.g. 2025" required />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-darkborder">
            📱 Contact & Links
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Phone Number <span className="text-danger">*</span></label>
              <input type="text" name="phone" value={profile.phone || ''} onChange={handleChange} className="input-field" placeholder="+91 98765 43210" required />
            </div>
            <div>
              <label className="form-label">Resume Link (PDF) <span className="text-danger">*</span></label>
              <input type="url" name="resume" value={profile.resume || ''} onChange={handleChange} className="input-field" placeholder="https://drive.google.com/..." required />
            </div>
            <div>
              <label className="form-label">LinkedIn Profile <span className="text-danger">*</span></label>
              <input type="url" name="linkedin" value={profile.linkedin || ''} onChange={handleChange} className="input-field" placeholder="https://linkedin.com/in/..." required />
            </div>
            <div>
              <label className="form-label">GitHub Profile <span className="text-danger">*</span></label>
              <input type="url" name="github" value={profile.github || ''} onChange={handleChange} className="input-field" placeholder="https://github.com/..." required />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-darkborder">
            🛠 Skills
          </h3>
          <div>
            <label className="form-label">Skills (comma-separated) <span className="text-danger">*</span></label>
            <input type="text" name="skills" value={profile.skills || ''} onChange={handleChange} className="input-field" placeholder="React, Node.js, Python, SQL..." required />
          </div>
          {profile.skills && (
            <div className="flex flex-wrap gap-2 mt-3">
              {profile.skills.split(',').map(s => s.trim()).filter(s => s).map((skill, i) => (
                <span key={i} className="badge-indigo">{skill}</span>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button type="submit" disabled={loading} className="btn-primary px-8 py-3">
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
