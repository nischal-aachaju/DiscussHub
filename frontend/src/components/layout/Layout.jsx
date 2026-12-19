import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect, useState } from "react";

const Layout = () => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("discuss-hub-theme");
    return savedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem("discuss-hub-theme", theme);
  }, [theme]);

  return (
    <div className={`app-shell ${theme} flex min-h-screen flex-col`}>
      <Navbar theme={theme} onThemeToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
      <main className="flex-1">
        <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default Layout
