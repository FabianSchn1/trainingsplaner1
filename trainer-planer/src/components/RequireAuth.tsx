import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isLoggedIn } from "@/auth/session";

export function RequireAuth() {
  const location = useLocation();
  if (!isLoggedIn()) {
    return <Navigate to="/anmelden" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
