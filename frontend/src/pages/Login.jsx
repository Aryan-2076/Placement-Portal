import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { GraduationCap, Mail, Lock, ArrowRight, AlertCircle, Info } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showVerifyNote, setShowVerifyNote] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); setShowVerifyNote(false); setLoading(true);
    try {
      await login(email, password);
      const userRes = await axios.get('/auth/profile');
      navigate(userRes.data.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      setError(msg);
      if (msg.toLowerCase().includes('verif') || msg.toLowerCase().includes('not saved') || msg.toLowerCase().includes('no verified')) {
        setShowVerifyNote(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-darkbg">
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-primary p-12 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
            <GraduationCap size={22} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">SmartPlacement</span>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold leading-tight">
            Your Career<br />Starts Here
          </h1>
          <p className="text-indigo-200 text-base leading-relaxed">
            The smart placement portal connecting talented students with top companies — all in one place.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            {[
              { num: '500+', label: 'Students Placed' },
              { num: '50+',  label: 'Partner Companies' },
              { num: '100%', label: 'Profile Verified' },
              { num: '24/7', label: 'Portal Access' },
            ].map(({ num, label }) => (
              <div key={label} className="bg-white/10 rounded-2xl p-4">
                <p className="text-2xl font-extrabold">{num}</p>
                <p className="text-indigo-200 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-indigo-300 text-xs">© 2025 Smart Placement Portal</p>
      </div>

      {/* Right login form */}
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
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Welcome back</h2>
            <p className="text-sm text-slate-500 dark:text-darkmuted mt-1">Sign in to your account to continue</p>
          </div>

          {error && (
            <div className="alert-error">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">{error}</p>
                {showVerifyNote && (
                  <p className="mt-1 text-xs opacity-80">📧 Please click the verification link sent to your email before logging in. Check spam too.</p>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="form-label" htmlFor="login-email">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="form-label" htmlFor="login-password">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base"
            >
              {loading ? (
                <><span className="spinner w-4 h-4" />Signing in...</>
              ) : (
                <>Sign In <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          {/* Email verification note */}
          <div className="alert-info">
            <Info size={15} className="shrink-0 mt-0.5" />
            <p className="text-xs">New users must verify their email before logging in. Check your inbox after registering.</p>
          </div>

          <p className="text-center text-sm text-slate-500 dark:text-darkmuted">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-semibold hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
