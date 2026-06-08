import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";

const studentLinks = [
  { to: "/", label: "Announcements" },
  { to: "/events", label: "Events" },
  { to: "/faculty", label: "Faculty" },
  { to: "/profile", label: "Profile" },
];

const staffLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/dashboard/announce", label: "Announcements" },
  { to: "/dashboard/events", label: "Events" },
  { to: "/dashboard/users", label: "Users" },
];

export function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isStaff = user?.role === "admin" || user?.role === "faculty";
  const links = isStaff ? staffLinks : studentLinks;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-chep-navy text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight">CHEP Portal</h1>
            <p className="text-xs text-blue-200">Centre for High Energy Physics · PU</p>
          </div>
          {user && (
            <div className="flex items-center gap-4">
              <span className="text-sm text-blue-100 hidden sm:inline">{user.name}</span>
              <button
                onClick={logout}
                className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1 rounded"
              >
                Logout
              </button>
            </div>
          )}
        </div>
        {user && (
          <nav className="max-w-5xl mx-auto px-4 pb-3 flex gap-1 overflow-x-auto">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded text-sm whitespace-nowrap ${
                  location.pathname === link.to
                    ? "bg-chep-gold text-chep-navy font-medium"
                    : "text-blue-100 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      <footer className="text-center text-xs text-gray-500 py-4 border-t">
        CHEP Department Portal · University of the Punjab
      </footer>
    </div>
  );
}
