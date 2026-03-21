import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, XCircle } from 'lucide-react';

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await axios.get(`/auth/verify-email/${token}`);
        setStatus('success');
        setMessage(res.data.message);
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Verification failed');
      }
    };
    verify();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-darkbg transition-colors duration-200">
      <div className="card shadow-lg text-center max-w-sm w-full p-8">
        {status === 'loading' && <div className="text-gray-600 dark:text-gray-300">Verifying your email...</div>}
        {status === 'success' && (
          <div className="flex flex-col items-center">
            <CheckCircle className="text-green-500 w-16 h-16 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Verified!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{message}</p>
            <Link to="/login" className="btn-primary w-full block">Proceed to Login</Link>
          </div>
        )}
        {status === 'error' && (
          <div className="flex flex-col items-center">
            <XCircle className="text-red-500 w-16 h-16 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Verification Failed</h2>
            <p className="text-red-600 mb-6">{message}</p>
            <Link to="/register" className="btn-primary w-full block">Go to Register</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
