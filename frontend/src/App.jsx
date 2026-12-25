import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import AdminUsers from "./pages/AdminUsers";
import Clubs from "./pages/Clubs";
import Dashboard from "./pages/Dashboard";
import Fixtures from "./pages/Fixtures";
import Forbidden from "./pages/Forbidden";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Predictions from "./pages/Predictions";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Scorers from "./pages/Scorers";
import Terms from "./pages/Terms";
import Trivia from "./pages/Trivia";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/scorers" element={<Scorers />} />
        <Route path="/trivia" element={<Trivia />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/forbidden" element={<Forbidden />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/predictions" element={<Predictions />} />
          <Route path="/profile" element={<Profile />} />
          <Route element={<RoleRoute roles={["admin"]} />}>
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
