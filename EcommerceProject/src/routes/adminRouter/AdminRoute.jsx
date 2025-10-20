import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../../Auth/useAuth";

export default function AdminRoute() {
  const { user, token } = useAuth();
  const location = useLocation();
  const role = (user?.role || "").toLowerCase();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (role !== "admin" && location.pathname.startsWith("/admin")) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
