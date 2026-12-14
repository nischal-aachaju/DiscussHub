import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      <Navbar/>
      <main className="flex-1">
        <Outlet/>
      </main>
    </div>
  )
}

export default Layout
