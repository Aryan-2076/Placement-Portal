import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  HiOutlineAcademicCap,
  HiOutlineLogout,
  HiOutlineUser,
  HiOutlineBriefcase,
  HiOutlineClipboardList,
  HiOutlineViewGrid,
  HiOutlineUserGroup,
  HiOutlinePlusCircle,
} from "react-icons/hi";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav className="bg-surface/80 backdrop-blur-xl border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-shadow">
              <HiOutlineAcademicCap className="text-white text-xl" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
              PlaceConnect
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1">
            {user.role === "student" ? (
              <>
                <NavLink to="/dashboard" icon={<HiOutlineViewGrid />}>
                  Dashboard
                </NavLink>
                <NavLink to="/profile" icon={<HiOutlineUser />}>
                  Profile
                </NavLink>
                <NavLink to="/internships" icon={<HiOutlineBriefcase />}>
                  Internships
                </NavLink>
                <NavLink to="/my-applications" icon={<HiOutlineClipboardList />}>
                  Applied
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/admin/dashboard" icon={<HiOutlineViewGrid />}>
                  Dashboard
                </NavLink>
                <NavLink to="/admin/post-internship" icon={<HiOutlinePlusCircle />}>
                  Post
                </NavLink>
                <NavLink to="/admin/applicants" icon={<HiOutlineClipboardList />}>
                  Applicants
                </NavLink>
                <NavLink to="/admin/students" icon={<HiOutlineUserGroup />}>
                  Students
                </NavLink>
              </>
            )}

            {/* User info + logout */}
            <div className="ml-3 pl-3 border-l border-border flex items-center gap-3">
              <span className="text-sm text-text-secondary hidden sm:block">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-all cursor-pointer"
                title="Logout"
              >
                <HiOutlineLogout className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, children }) => {
  return (
    <Link
      to={to}
      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-primary/10 transition-all"
    >
      <span className="text-lg">{icon}</span>
      <span className="hidden md:inline">{children}</span>
    </Link>
  );
};

export default Navbar;
