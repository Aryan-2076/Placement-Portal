import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom'; // Navigate = redirect, Outlet = render child routes
import { AuthContext } from '../context/AuthContext'; // get user data

const ProtectedRoute = ({ role }) => {
  const { user } = useContext(AuthContext); // get current user

  if (!user) return <Navigate to="/login" replace />; // if not logged in → go to login

  if (role && user.role !== role) {
    // if role is given and user role does not match → redirect based on role
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} replace />;
  }

  return <Outlet />; // if allowed → render the actual page
};

export default ProtectedRoute;
