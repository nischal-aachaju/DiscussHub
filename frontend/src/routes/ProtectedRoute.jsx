import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
export default function ProtectedRoute({ adminOnly = false, allowIncompleteProfile = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) {
    return <p className="p-10 text-center text-slate-600">Loading...</p>;
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (adminOnly && user.role !== "admin") return <Navigate to="/dashboard" replace />;
  if (!adminOnly && !allowIncompleteProfile && user.role !== "admin" && !user.avatar_path) {
    return <Navigate to="/profile" replace state={{ profileRequired: true }} />;
  }
  return <Outlet />;
}
