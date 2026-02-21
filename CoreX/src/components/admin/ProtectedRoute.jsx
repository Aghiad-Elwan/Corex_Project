import { Navigate, Outlet, useLocation } from "react-router-dom";
import { auth } from "../../lib/api.js";

export default function ProtectedRoute() {
  const location = useLocation();
  const token = auth.getToken();
  const isAdminFlag = localStorage.getItem("isAdmin") === "true";

  if (!token && !isAdminFlag) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
