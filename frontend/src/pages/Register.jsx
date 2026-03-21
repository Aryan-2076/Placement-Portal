import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/auth/register', { ...formData, role: 'student' });
      setMsg(res.data.message);
      setError('');
      setFormData({ name: '', email: '', password: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      setMsg('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-darkbg">
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-gradient-to-br from-violet-600 to-primary p-12 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
            <GraduationCap size={22} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">SmartPlacement</span>
        </div>

        <div className="space-y-5">
          <h1 className="text-4xl font-extrabold leading-tight">
            Join the<br />Placement Portal
          </h1>
          <p className="text-indigo-200 text-base leading-relaxed">
            Create your account, complete your profile, and get discovered by top companies.
          </p>

          <div className="space-y-3 pt-2">
            {[
              '✅ One-click application to any internship',
              '✅ Automatic eligibility checking',
              '✅ Interview slot booking',
              '✅ Real-time application status',
            ].map(item => (
              <p key={item} className="text-indigo-100 text-sm">{item}</p>
            ))}
          </div>
        </div>

        <p className="text-indigo-300 text-xs">© 2025 Smart Placement Portal</p>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md space-y-8 animate-slide-up">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="font-bold text-base text-slate-900 dark:text-white">SmartPlacement</span>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Create your account</h2>
            <p className="text-sm text-slate-500 dark:text-darkmuted mt-1">Student registration — free & instant</p>
          </div>

          {error && (
            <div className="alert-error">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {msg ? (
            <div className="card border border-emerald-200 dark:border-emerald-800 text-center py-10 space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="text-emerald-500" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Check your email!</h3>
              <p className="text-sm text-slate-500 dark:text-darkmuted">{msg}</p>
              <p className="text-xs text-slate-400">Didn't receive it? Check your spam folder.</p>
              <Link to="/login" className="btn-primary inline-flex mx-auto">Go to Login</Link>
            </div>
          ) : (
            <>
              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label className="form-label" htmlFor="reg-name">Full Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="reg-name"
                      type="text"
                      placeholder="Your full name"
                      className="input-field pl-10"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="reg-email">College Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="reg-email"
                      type="email"
                      placeholder="you@college.edu"
                      className="input-field pl-10"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="reg-password">Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="reg-password"
                      type="password"
                      placeholder="Min. 6 characters"
                      className="input-field pl-10"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
                  {loading ? (
                    <><span className="spinner w-4 h-4" />Sending verification...</>
                  ) : (
                    <>Register as Student <ArrowRight size={16} /></>
                  )}
                </button>
              </form>

              <p className="text-center text-sm text-slate-500 dark:text-darkmuted">
                Already have an account?{' '}
                <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
