import { Navigate, useLocation } from "react-router-dom";
import useAuth from "./useAuth";

export default function ProtectedUserRoute({ children }) {
  const { user, token } = useAuth();
  const location = useLocation();
  const role = (user?.role || "").toLowerCase();
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role === "admin" && !location.pathname.startsWith("/admin")) {
    return <Navigate to="/admin" replace />;
  }
  if (role !== "admin" && location.pathname.startsWith("/admin")) {
    return <Navigate to="/" replace />;
  }

  return children;
}
