import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Button from "../ui/Button";
import logo from "../../assets/images/logo.png";
import logoText from "../../assets/images/logo_text.png"
import { useEffect, useRef, useState } from "react";

export default function Navbar({ theme, onThemeToggle }) {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");
  const [Profile, setProfile] = useState(false);
  const profileRef = useRef(null);

  async function handleLogout() {
    setError("");
    try {
      await logout();
    } catch (err) {
      setError(err.message);
    }
  }
  const myProfile = () => {
    setProfile(!Profile)
  }
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar-shell">
      <div className="flex items-center justify-between w-full h-16 px-4 mx-auto sm:px-8 md:px-16 lg:px-32">
        <Link to="/" className="flex items-center gap-1 text-xl font-bold tracking-tight text-brand-900 sm:gap-1.5">
          <img className="h-6 sm:h-10" src={logo} alt="Discuss Hub logo" />
          <img className="h-5 sm:h-6" src={logoText} alt="Discuss Hub" />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            className="theme-toggle"
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
            <span className="hidden sm:inline">{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>

          {!user && (
            <Link to="/login">
              <Button className="sm:px-6">Get Started</Button>
            </Link>
          )}
        </div>

        {user && (
          <div className="relative" ref={profileRef}>
            <Button variant="ghost" className="rounded-8xl " onClick={myProfile}>
              Hi, {user.name}
            </Button>

            {Profile && (
              <div className="absolute right-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-[#0d1017] p-4 text-white shadow-xl">
                {/* User info */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center text-sm font-bold uppercase bg-blue-500 rounded-full h-11 w-11 shrink-0">
                    {user.name?.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{user.name}</p>
                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                  </div>
                </div>

                <div className="h-px my-4 bg-white/10" />

               
                <div className="space-y-2">
                  <Button
                    variant="light"
                    onClick={handleLogout}
                    className="w-full rounded-lg bg-[#161a23] px-3 py-2.5 text-left text-sm font-medium text-gray-200 transition hover:bg-[#1c212c]"
                  >
                    Log out
                  </Button>

                  <Button
                    variant="ghost"
                    className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-400 transition"
                  >
                    Delete account
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="text-center text-red-400">
          {error}
        </p>
      )}
    </header>
  );
}
