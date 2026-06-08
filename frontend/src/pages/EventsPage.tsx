import { useEffect, useState } from "react";
import { api, type Event } from "../lib/api";
import { useAuth } from "../lib/auth";

export function EventsPage() {
  const { token, user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .events()
      .then(setEvents)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleRsvp = async (eventId: string) => {
    if (!token) return;
    try {
      await api.rsvpEvent(token, eventId);
      alert("RSVP confirmed!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "RSVP failed");
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-chep-navy mb-6">Upcoming Events</h1>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : events.length === 0 ? (
        <p className="text-gray-500 bg-white rounded-lg border p-8 text-center">No upcoming events.</p>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <article key={event.id} className="bg-white rounded-lg border p-4 shadow-sm">
              <h2 className="font-semibold text-chep-navy">{event.title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                {event.date} · {event.start_time}–{event.end_time} · {event.venue}
              </p>
              {event.speaker && (
                <p className="text-sm text-gray-500 mt-1">Speaker: {event.speaker}</p>
              )}
              <p className="text-sm text-gray-700 mt-3">{event.description}</p>
              <div className="flex items-center gap-3 mt-3">
                <span className="text-xs text-gray-500">{event.rsvp_count} RSVP'd</span>
                {user?.role === "student" && event.rsvp_enabled && (
                  <button
                    onClick={() => handleRsvp(event.id)}
                    className="text-sm bg-chep-navy text-white px-3 py-1 rounded"
                  >
                    RSVP
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
