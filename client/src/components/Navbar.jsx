import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiBriefcase, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const roleHome = (role) => {
  if (role === "admin") return "/admin/dashboard";
  if (role === "employer") return "/employer/dashboard";
  return "/jobseeker/dashboard";
};

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-xl text-secondary"
        >
          <span className="bg-primary text-white p-2 rounded-xl">
            <FiBriefcase />
          </span>
          JobMatch
        </Link>

        <div className="hidden md:flex items-center gap-6 font-medium text-slate-600">
          <NavLink to="/" className="hover:text-primary">
            Home
          </NavLink>

          <NavLink to="/jobs" className="hover:text-primary">
            Jobs
          </NavLink>

          {user && (
            <NavLink to={roleHome(user.role)} className="hover:text-primary">
              Dashboard
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/login"
                className="font-semibold text-slate-700 hover:text-primary"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-primary text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="hidden sm:block text-sm text-slate-600">
                {user.name} ({user.role})
              </span>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-200"
              >
                <FiLogOut /> Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;