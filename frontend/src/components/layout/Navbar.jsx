
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import logoDark from "../../assets/images/logo.png";
import logo from "../../assets/images/logo_dark.png";
import logoTextDark from "../../assets/images/logo_text.png";
import logoText from "../../assets/images/logo_text_dark.png";
const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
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

        {/* Theme switch and buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex rounded-full border border-line bg-subtle p-0.5">
            {themes.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                aria-label={label}
                aria-pressed={theme === value}
                className={`cursor-pointer rounded-full p-1.5 transition-colors ${theme === value
                  ? "bg-surface text-content shadow-sm"
                  : "text-content-muted hover:text-content"
                  }`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>

          <a
            href="/login"
            className="whitespace-nowrap rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-content transition-colors hover:bg-subtle"
          >
            Log in
          </a>
          <a
            href="/register"
            className="hidden whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-solid transition-colors hover:bg-primary-hover sm:block"
          >
            Get started
          </a>
        </div>
      </nav>
    </header>
  );
}

