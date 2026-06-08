import { useAuth } from "../../lib/auth";

export function DashboardHome() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-xl font-bold text-chep-navy mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-6">Welcome back, {user?.name}.</p>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Post announcement", to: "/dashboard/announce", desc: "Target students by semester" },
          { label: "Create event", to: "/dashboard/events", desc: "Seminars and department events" },
          { label: "Manage users", to: "/dashboard/users", desc: "Students and faculty" },
        ].map((card) => (
          <a
            key={card.to}
            href={card.to}
            className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <h2 className="font-semibold text-chep-navy">{card.label}</h2>
            <p className="text-sm text-gray-500 mt-1">{card.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
