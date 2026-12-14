import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getAdminSession } from "../api/auth";
import { useAuth } from "../hooks/useAuth";
import AuthCard from "../components/auth/AuthCard";

export default function Dashboard({ admin = false }) {
  const { user } = useAuth();
  const [verified, setVerified] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!admin) return;
    let active = true;
    getAdminSession()
      .then(data => { if (active) setVerified(data.user); })
      .catch(err => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [admin]);

  if (!admin && user.role === "admin") return <Navigate to="/admin" replace />;
  const account = admin ? verified : user;
  return (
    <AuthCard title={admin ? "Admin account" : "Your account"} subtitle={account && `Welcome back, ${account.name}.`}>
      {error && <p role="alert">{error}</p>}
      {!account && !error && <p role="status">Checking access...</p>}
      {account && <dl className="grid gap-4">
        <div><dt className="text-sm text-slate-500">Email address</dt><dd>{account.email}</dd></div>
        <div><dt className="text-sm text-slate-500">Account role</dt><dd className="capitalize">{account.role}</dd></div>
      </dl>}
    </AuthCard>
  );
}
