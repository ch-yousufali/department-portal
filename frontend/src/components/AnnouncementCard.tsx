import { useState } from "react";
import type { Announcement } from "../lib/api";

function formatTarget(a: Announcement): string {
  const parts: string[] = [];
  if (!a.target_semesters) {
    parts.push("All semesters");
  } else {
    parts.push(a.target_semesters.map((s) => `Sem ${s}`).join(", "));
  }
  if (a.target_batch !== "all") {
    parts.push(a.target_batch === "morning" ? "Morning" : "Evening");
  }
  return parts.join(" · ");
}

export function AnnouncementCard({ announcement }: { announcement: Announcement }) {
  const [expanded, setExpanded] = useState(false);
  const date = new Date(announcement.created_at).toLocaleString();

  return (
    <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold text-chep-navy">{announcement.title}</h2>
        <time className="text-xs text-gray-500 whitespace-nowrap">{date}</time>
      </div>
      <p className="text-xs text-gray-500 mt-1">
        {announcement.author_name} · {formatTarget(announcement)}
      </p>
      <p className="text-sm text-gray-700 mt-3 whitespace-pre-wrap">
        {expanded ? announcement.body : `${announcement.body.slice(0, 200)}${announcement.body.length > 200 ? "…" : ""}`}
      </p>
      {announcement.body.length > 200 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm text-chep-navy mt-2 hover:underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </article>
  );
}
