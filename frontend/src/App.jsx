import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import TermsAndConditions from "./pages/TermsAndConditions";
import VoiceRoom from "./pages/VoiceRoom";
import Invite from "./pages/Invite";
import Profile from "./pages/Profile";
import GroupFiles from "./pages/GroupFiles";
import GroupNotes from "./pages/GroupNotes";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route element={<GuestRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/TermsAndConditions" element={<TermsAndConditions />} />
        </Route>
      </Route>
      <Route element={<Layout />}>
        <Route element={<ProtectedRoute allowIncompleteProfile />}>
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/room/:code" element={<VoiceRoom />} />
          <Route path="/join/:code" element={<Invite />} />
          <Route path="/groups/:code/files" element={<GroupFiles />} />
          <Route path="/groups/:code/notes" element={<GroupNotes />} />
        </Route>
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="/admin" element={<Dashboard admin />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>

    </Routes>
  );
}
