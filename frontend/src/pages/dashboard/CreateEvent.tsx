import { FormEvent, useState } from "react";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/auth";

export function CreateEvent() {
  const { token } = useAuth();
  const [form, setForm] = useState({
    title: "",
    description: "",
    speaker: "",
    date: "",
    start_time: "",
    end_time: "",
    venue: "",
    rsvp_enabled: true,
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      await api.createEvent(token, {
        ...form,
        target_semesters: null,
        target_batch: "all",
      });
      setMessage("Event created!");
      setForm({
        title: "",
        description: "",
        speaker: "",
        date: "",
        start_time: "",
        end_time: "",
        venue: "",
        rsvp_enabled: true,
      });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed");
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold text-chep-navy mb-6">Create Event</h1>
      <form onSubmit={handleSubmit} className="bg-white border rounded-lg p-6 space-y-4">
        {(["title", "speaker", "venue"] as const).map((field) => (
          <div key={field}>
            <label className="block text-sm font-medium mb-1 capitalize">{field}</label>
            <input
              required={field !== "speaker"}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
        ))}
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Start</label>
            <input
              type="time"
              required
              value={form.start_time}
              onChange={(e) => setForm({ ...form, start_time: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">End</label>
            <input
              type="time"
              required
              value={form.end_time}
              onChange={(e) => setForm({ ...form, end_time: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.rsvp_enabled}
            onChange={(e) => setForm({ ...form, rsvp_enabled: e.target.checked })}
          />
          Enable RSVP
        </label>
        {message && <p className="text-sm text-chep-navy">{message}</p>}
        <button type="submit" className="bg-chep-navy text-white px-6 py-2 rounded-lg">
          Create event
        </button>
      </form>
    </div>
  );
}
