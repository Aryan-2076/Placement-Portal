import React, { useContext } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { AuthContext } from './context/AuthContext';

const Layout = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50 dark:bg-darkbg transition-colors duration-200">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {user && <Sidebar role={user.role} />}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-slide-up">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
