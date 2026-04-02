import React, { useContext, useState, useEffect, useRef } from 'react';
import { AuthContext } from '../context/AuthContext'; // get user and logout
import { ThemeContext } from '../context/ThemeContext'; // get theme and toggle
import { Bell, Moon, Sun, LogOut, GraduationCap, ChevronDown } from 'lucide-react'; // icons
import { useNavigate } from 'react-router-dom'; // for navigation
import axios from 'axios'; // for API calls

//props handles parents data while state handles components data 

const Navbar = () => {
  const { user, logout } = useContext(AuthContext); // user data
  const { darkMode, toggleDarkMode } = useContext(ThemeContext); // theme state
  const navigate = useNavigate(); // navigate function

  const [notifications, setNotifications] = useState([]); // store notifications
  const [dropdown, setDropdown] = useState(false); // dropdown open/close
  const dropRef = useRef(null); // reference for dropdown

  useEffect(() => {
    if (user) {
      axios.get('/shared/notifications')
        .then((res) => setNotifications(res.data)) // save notifications
        .catch(() => { });
    }
  }, [user]);

  // close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropdown(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout(); // clear user
    navigate('/login'); // go to login
  };

  const markRead = async (id) => {
    await axios.put(`/shared/notifications/${id}`); // update backend
    setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n)); // update UI
  };

  const unreadCount = notifications.filter(n => !n.isRead).length; // count unread

  return (<header className="sticky top-0 z-40 bg-white/80 dark:bg-darkcard/80 backdrop-blur-md border-b border-slate-200 dark:border-darkborder transition-colors duration-200"> <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

    ```
    {/* brand/logo */}
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-sm">
        <GraduationCap size={18} className="text-white" />
      </div>
      <span className="font-bold text-base text-slate-900 dark:text-white tracking-tight">
        Smart<span className="text-primary">Placement</span>
      </span>
    </div>

    {/* right side controls */}
    <div className="flex items-center gap-2">

      {/* theme toggle button */}
      <button
        onClick={toggleDarkMode}
        className="btn-ghost w-9 h-9 p-0 rounded-xl"
        title={darkMode ? 'Light mode' : 'Dark mode'}
      >
        {darkMode
          ? <Sun size={17} className="text-amber-400" />
          : <Moon size={17} className="text-slate-500" />}
      </button>

      {user && (
        <>
          {/* notifications */}
          <div className="relative" ref={dropRef}>
            <button
              onClick={() => setDropdown(!dropdown)} // toggle dropdown
              className="btn-ghost w-9 h-9 p-0 rounded-xl relative"
              title="Notifications"
            >
              <Bell size={17} className="text-slate-500 dark:text-slate-400" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {dropdown && (
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-darkcard border border-slate-200 dark:border-darkborder shadow-soft rounded-xl overflow-hidden z-50 animate-fade-in">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-darkborder flex items-center justify-between">
                  <span className="font-semibold text-sm text-slate-900 dark:text-white">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="badge-indigo">{unreadCount} new</span>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="py-8 text-center text-sm text-slate-400 dark:text-darkmuted">
                      🔔 No notifications yet
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n._id}
                        onClick={() => markRead(n._id)} // mark as read
                        className={`px-4 py-3 text-sm border-b border-slate-50 dark:border-darkborder cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/50
                          ${n.isRead ? 'text-slate-500 dark:text-darkmuted' : 'text-slate-800 dark:text-white font-medium bg-indigo-50/50 dark:bg-indigo-900/10'}`}
                      >
                        {!n.isRead && <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 align-middle" />}
                        {n.message}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* user info + logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-darkborder ml-1">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-500 dark:text-darkmuted capitalize">{user.role}</p>
            </div>
            <div className="w-8 h-8 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold text-sm">{user.name?.[0]?.toUpperCase()}</span>
            </div>
            <button
              onClick={handleLogout} // logout
              className="btn-ghost w-9 h-9 p-0 rounded-xl text-danger hover:bg-red-50 dark:hover:bg-red-900/20"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  </div>
  </header>

  );
};

export default Navbar;
