import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";
import logoDark from "../../assets/images/logo.png";
import logo from "../../assets/images/logo_dark.png";
import logoTextDark from "../../assets/images/logo_text.png";
import logoText from "../../assets/images/logo_text_dark.png";

const links = [
  { label: "Features", to: "/#features" },
  { label: "How it works", to: "/#how-it-works" },
];

const themes = [
  { value: "light", label: "Light mode", Icon: Sun },
  { value: "dark", label: "Dark mode", Icon: Moon },
];

function getInitialTheme() {
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default function Navbar() {
  const [theme, setTheme] = useState(getInitialTheme);
  const { user, loading, isAdmin } = useAuth();
  const displayName = user?.name?.trim() || "User";

  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash, key]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {
   //
    }
  }, [theme]);

  return (
    <header className="w-full border-b border-line bg-surface">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

        <div className="flex items-center gap-8">
          <Link to="/" aria-label="Discuss Hub" className="flex shrink-0 items-center gap-2">

            <img src={logo} alt="" className="h-8 w-8 object-contain dark:hidden" />
            <img src={logoDark} alt="" className="hidden h-8 w-8 object-contain dark:block" />

            <img src={logoText} alt="" className="h-7 w-auto dark:hidden" />
            <img src={logoTextDark} alt="" className="hidden h-7 w-auto dark:block" />
          </Link>

          {!user && (
            <ul className="hidden items-center gap-6 md:flex">
              {links.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-content-secondary transition-colors hover:text-content"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex rounded-full border border-line bg-subtle p-0.5">
            {themes.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                aria-label={label}
                aria-pressed={theme === value}
                className={`cursor-pointer rounded-full p-1.5 transition-colors ${
                  theme === value
                    ? "bg-surface text-content shadow-sm"
                    : "text-content-muted hover:text-content"
                }`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>

          {!loading && user && (
            <Button
              to={isAdmin ? "/admin" : "/dashboard"}
              variant="outline"
              aria-label={`${isAdmin ? "Admin dashboard" : "My profile"}: ${displayName}`}
              className="rounded-full! pl-1 pr-1 sm:pr-3"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-on-solid"
              >
                {displayName.charAt(0).toUpperCase()}
              </span>
              <span className="max-w-32 truncate max-sm:hidden">{displayName}</span>
              {isAdmin && (
                <span className="rounded-full bg-primary-bg px-2 py-0.5 text-xs text-primary-fg max-sm:hidden">
                  Admin
                </span>
              )}
            </Button>
          )}

          {!loading && !user && (
            <>
              <Button to="/login" variant="outline">
                Log in
              </Button>
              <Button to="/register" className="max-sm:hidden">
                Get started
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}