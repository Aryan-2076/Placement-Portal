import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext'; // context for login/logout
import { useNavigate, Link } from 'react-router-dom'; // navigation
import axios from 'axios'; // API calls
import { GraduationCap, Mail, Lock, ArrowRight, AlertCircle, Info } from 'lucide-react';

const Login = () => {

  // State for storing user input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Get login function from AuthContext
  const { login } = useContext(AuthContext);

  // Hook to redirect user after login
  const navigate = useNavigate();

  // Error + UI states
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showVerifyNote, setShowVerifyNote] = useState(false);

  // Function runs when form is submitted
  const handleLogin = async (e) => {
    e.preventDefault(); // prevent page reload

    setError('');
    setShowVerifyNote(false);
    setLoading(true);

    try {
      // Step 1: Call login function (API inside context)
      await login(email, password);

      // Step 2: Fetch user profile to check role
      const userRes = await axios.get('/auth/profile');

      // Step 3: Redirect based on role
      navigate(
        userRes.data.role === 'admin'
          ? '/admin/dashboard'
          : '/student/dashboard'
      );

    } catch (err) {

      // Get error message from backend
      const msg = err.response?.data?.message || 'Login failed';
      setError(msg);

      // If email not verified → show message
      if (
        msg.toLowerCase().includes('verif') ||
        msg.toLowerCase().includes('not saved') ||
        msg.toLowerCase().includes('no verified')
      ) {
        setShowVerifyNote(true);
      }

    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-darkbg">

      {/* LEFT SIDE UI (only visible on large screens) */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-primary p-12 text-white">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
            <GraduationCap size={22} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">SmartPlacement</span>
        </div>

        {/* Hero Content */}
        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold">
            Your Career<br />Starts Here
          </h1>

          {/* Stats Section */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            {[
              { num: '500+', label: 'Students Placed' },
              { num: '50+', label: 'Partner Companies' },
              { num: '100%', label: 'Profile Verified' },
              { num: '24/7', label: 'Portal Access' },
            ].map(({ num, label }) => (
              <div key={label} className="bg-white/10 rounded-2xl p-4">
                <p className="text-2xl font-extrabold">{num}</p>
                <p className="text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE LOGIN FORM */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-md space-y-8">

          {/* ERROR MESSAGE */}
          {error && (
            <div className="alert-error">
              <AlertCircle size={16} />
              <div>
                <p>{error}</p>

                {/* Show only if email not verified */}
                {showVerifyNote && (
                  <p className="text-xs">
                    Please verify your email before login.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* EMAIL INPUT */}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />

            {/* PASSWORD INPUT */}
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />

            {/* SUBMIT BUTTON */}
            <button type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>

          {/* REGISTER LINK */}
          <Link to="/register">Create account</Link>

        </div>
      </div>
    </div>
  );
};

export default Login;