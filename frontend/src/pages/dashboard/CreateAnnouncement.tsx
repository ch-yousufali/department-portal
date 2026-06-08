import { FormEvent, useState } from "react";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/auth";

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export function CreateAnnouncement() {
  const { token } = useAuth();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [allStudents, setAllStudents] = useState(true);
  const [selectedSemesters, setSelectedSemesters] = useState<number[]>([]);
  const [targetBatch, setTargetBatch] = useState<"all" | "morning" | "evening">("all");
  const [sendPush, setSendPush] = useState(true);
  const [sendEmail, setSendEmail] = useState(true);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const toggleSemester = (sem: number) => {
    setSelectedSemesters((prev) =>
      prev.includes(sem) ? prev.filter((s) => s !== sem) : [...prev, sem]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSubmitting(true);
    setMessage("");
    try {
      await api.createAnnouncement(token, {
        title,
        body,
        target_semesters: allStudents ? null : selectedSemesters,
        target_batch: targetBatch,
        send_push: sendPush,
        send_email: sendEmail,
      });
      setMessage("Announcement published!");
      setTitle("");
      setBody("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed to publish");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold text-chep-navy mb-6">Create Announcement</h1>

      <form onSubmit={handleSubmit} className="bg-white border rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            required
            rows={6}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <fieldset>
          <legend className="text-sm font-medium mb-2">Target audience</legend>
          <label className="flex items-center gap-2 text-sm mb-2">
            <input
              type="checkbox"
              checked={allStudents}
              onChange={(e) => setAllStudents(e.target.checked)}
            />
            All students
          </label>
          <div className={`grid grid-cols-4 gap-2 ${allStudents ? "opacity-40 pointer-events-none" : ""}`}>
            {SEMESTERS.map((sem) => (
              <label key={sem} className="flex items-center gap-1 text-sm">
                <input
                  type="checkbox"
                  checked={selectedSemesters.includes(sem)}
                  onChange={() => toggleSemester(sem)}
                />
                Sem {sem}
              </label>
            ))}
          </div>
          <select
            value={targetBatch}
            onChange={(e) => setTargetBatch(e.target.value as typeof targetBatch)}
            disabled={allStudents}
            className="mt-2 border rounded px-2 py-1 text-sm"
          >
            <option value="all">All batches</option>
            <option value="morning">Morning only</option>
            <option value="evening">Evening only</option>
          </select>
        </fieldset>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={sendPush} onChange={(e) => setSendPush(e.target.checked)} />
            Send push notification
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={sendEmail} onChange={(e) => setSendEmail(e.target.checked)} />
            Send email
          </label>
        </div>

        {message && <p className="text-sm text-chep-navy">{message}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="bg-chep-navy text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50"
        >
          {submitting ? "Publishing…" : "Post announcement"}
        </button>
      </form>
    </div>
  );
}
