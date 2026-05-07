import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roleHome = (role) => {
  if (role === "admin") return "/admin/dashboard";
  if (role === "employer") return "/employer/dashboard";
  return "/jobseeker/dashboard";
};

function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={roleHome(user.role)} replace />;
  }

  return children;
}

export default ProtectedRoute;