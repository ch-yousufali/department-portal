import { useEffect, useState } from "react";
import { AnnouncementCard } from "../components/AnnouncementCard";
import { IOSInstallBanner } from "../components/IOSInstallBanner";
import { api, type Announcement } from "../lib/api";
import { useAuth } from "../lib/auth";

export function HomePage() {
  const { token } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    api
      .announcements(token, search || undefined)
      .then(setAnnouncements)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [token, search]);

  return (
    <div>
      <IOSInstallBanner />
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-chep-navy">Announcements</h1>
        <input
          type="search"
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-1.5 text-sm w-48"
        />
      </div>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : announcements.length === 0 ? (
        <p className="text-gray-500 bg-white rounded-lg border p-8 text-center">
          No announcements yet.
        </p>
      ) : (
        <div className="space-y-4">
          {announcements.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>
      )}
    </div>
  );
}
