import React from 'react';
import { NavLink } from 'react-router-dom'; // navigation + active link detection
import {
  LayoutDashboard, User, Briefcase, FileText,
  CalendarCheck, Users, PlusCircle, ClipboardList
} from 'lucide-react'; // icons

const SidebarLink = ({ to, icon, label }) => (
  <NavLink
    to={to} // route path
    className={({ isActive }) =>
      `sidebar-link ${isActive ? 'sidebar-link-active' : ''}` // highlight if active
    }

  >

    ```
    <span className="flex-shrink-0">{icon}</span> {/* icon */}
    ```

    ```
    <span className="truncate">{label}</span> {/* text */}
    ```

  </NavLink>
);

const SidebarSection = ({ label }) => (

  <p className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-darkmuted">
    {label} {/* section title */}
  </p>
);

const Sidebar = ({ role }) => {
  return (<aside className="hidden md:flex flex-col w-60 shrink-0 bg-white dark:bg-darkcard border-r border-slate-100 dark:border-darkborder h-full overflow-y-auto transition-colors duration-200"> {/* sidebar container */} <nav className="flex flex-col gap-0.5 p-3 flex-1"> {/* links wrapper */}

    ```
    {role === 'student' && ( // render student menu
      <>
        <SidebarSection label="Overview" />
        <SidebarLink to="/student/dashboard" icon={<LayoutDashboard size={17} />} label="Dashboard" /> {/* dashboard */}
        <SidebarLink to="/student/profile" icon={<User size={17} />} label="My Profile" /> {/* profile */}

        <SidebarSection label="Opportunities" />
        <SidebarLink to="/student/jobs" icon={<Briefcase size={17} />} label="Job Listings" /> {/* jobs */}
        <SidebarLink to="/student/applied" icon={<FileText size={17} />} label="My Applications" /> {/* applied */}
        <SidebarLink to="/student/interviews" icon={<CalendarCheck size={17} />} label="Interviews" /> {/* interviews */}
      </>
    )}

    {role === 'admin' && ( // render admin menu
      <>
        <SidebarSection label="Overview" />
        <SidebarLink to="/admin/dashboard" icon={<LayoutDashboard size={17} />} label="Dashboard" /> {/* dashboard */}

        <SidebarSection label="Manage" />
        <SidebarLink to="/admin/post-job" icon={<PlusCircle size={17} />} label="Post Internship" /> {/* post job */}
        <SidebarLink to="/admin/applicants" icon={<ClipboardList size={17} />} label="Applicants" /> {/* applicants */}
        <SidebarLink to="/admin/interviews" icon={<CalendarCheck size={17} />} label="Interviews" /> {/* interviews */}
        <SidebarLink to="/admin/students" icon={<Users size={17} />} label="Student Database" /> {/* students */}
      </>
    )}
  </nav>

    <div className="p-4 border-t border-slate-100 dark:border-darkborder"> {/* footer */}
      <p className="text-[10px] text-slate-400 dark:text-darkmuted text-center">Smart Placement Portal</p>
      <p className="text-[10px] text-slate-300 dark:text-slate-600 text-center">v1.0</p>
    </div>
  </aside>


  );
};

export default Sidebar;
