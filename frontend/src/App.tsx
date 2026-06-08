import type { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { useAuth } from "./lib/auth";
import { EventsPage } from "./pages/EventsPage";
import { FacultyPage } from "./pages/FacultyPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SignupPage } from "./pages/SignupPage";
import { CreateAnnouncement } from "./pages/dashboard/CreateAnnouncement";
import { CreateEvent } from "./pages/dashboard/CreateEvent";
import { DashboardHome } from "./pages/dashboard/DashboardHome";
import { UserManagement } from "./pages/dashboard/UserManagement";

function ProtectedRoute({ children, roles }: { children: ReactNode; roles?: string[] }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="text-center py-12 text-gray-500">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;

  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="faculty" element={<FacultyPage />} />
        <Route path="profile" element={<ProfilePage />} />

        <Route
          path="dashboard"
          element={
            <ProtectedRoute roles={["admin", "faculty"]}>
              <DashboardHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="dashboard/announce"
          element={
            <ProtectedRoute roles={["admin", "faculty"]}>
              <CreateAnnouncement />
            </ProtectedRoute>
          }
        />
        <Route
          path="dashboard/events"
          element={
            <ProtectedRoute roles={["admin", "faculty"]}>
              <CreateEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="dashboard/users"
          element={
            <ProtectedRoute roles={["admin"]}>
              <UserManagement />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
