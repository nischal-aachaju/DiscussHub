import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getAdminSession } from "../api/auth";    
import AdminGroups from "./Dashboard/AdminGroups.jsx";
import GroupChoice from "./Dashboard/GroupChoice.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function Dashboard({ admin = false }) {
  const { user } = useAuth();
  const [verified, setVerified] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!admin) return;
    let active = true;
    getAdminSession()
      .then((data) => { if (active) setVerified(data.user); })
      .catch((err) => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [admin]);

  if (!admin && user.role === "admin") return <Navigate to="/admin" replace />;
  const account = admin ? verified : user;

  return (
    <>
      {!account && !error && <p role="status">Checking access...</p>}
      {error && <p role="alert" className="text-center text-red-400">{error}</p>}

      {account && (admin ? <AdminGroups /> : <GroupChoice />)}
    </>
  );
} 