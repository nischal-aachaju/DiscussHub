import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
export default function GuestRoute() {
    const { user, loading } = useAuth();
    if (loading) {
        return <p className="p-10 text-center text-slate-600">Loading...</p>;
    }
    if (user) {
        const destination = user.role === "admin" ? "/admin" : user.avatar_path ? "/dashboard" : "/profile";
        return <Navigate to={destination} replace />;
    }
    return <Outlet />;
}
