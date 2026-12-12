import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import HowItWorks from "./pages/HowItWorks";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import { useEffect } from "react";
import { api } from "./api/Client";
import Dashboard from "./pages/Dashboard";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
export default function App() {
  useEffect(() => {
    api("/health").then(console.log).catch(console.error);

  }, [])
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
       
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/how" element={<HowItWorks />} />
          <Route element={<ProtectedRoute/>}>
            <Route path="/Dashboard" element={<Dashboard />} />
          </Route>
        
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

    </>
  );
}

