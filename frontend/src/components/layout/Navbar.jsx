import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Button from "../ui/Button";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");
  async function handleLogout() {
    setError("");
    try {
      await logout();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-brand-900">
          <span aria-hidden="true" className="grid h-8 w-9 place-items-center rounded-xl rounded-bl-sm bg-brand-700 pb-2 text-white">...</span>
          Discuss Hub
        </Link>
        {user && <Button variant="outline" onClick={handleLogout}>Log out</Button>}
      </div>
      {error && <p role="alert" className="text-center text-red-700">{error}</p>}
    </header>
  );
}
