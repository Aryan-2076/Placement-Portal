import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';

import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import JobsList from './pages/student/Jobs';
import AppliedJobs from './pages/student/AppliedJobs';
import StudentInterviews from './pages/student/Interviews';

import AdminDashboard from './pages/admin/AdminDashboard';
import PostJob from './pages/admin/PostJob';
import Applicants from './pages/admin/Applicants';
import ManageStudents from './pages/admin/ManageStudents';
import AdminInterviews from './pages/admin/AdminInterviews';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email/:token" element={<VerifyEmail />} />
            
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/login" replace />} />
              
              <Route element={<ProtectedRoute role="student" />}>
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/profile" element={<StudentProfile />} />
                <Route path="/student/jobs" element={<JobsList />} />
                <Route path="/student/applied" element={<AppliedJobs />} />
                <Route path="/student/interviews" element={<StudentInterviews />} />
              </Route>

              <Route element={<ProtectedRoute role="admin" />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/post-job" element={<PostJob />} />
                <Route path="/admin/applicants" element={<Applicants />} />
                <Route path="/admin/students" element={<ManageStudents />} />
                <Route path="/admin/interviews" element={<AdminInterviews />} />
              </Route>
            </Route>

          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
