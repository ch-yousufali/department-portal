import { useEffect, useState } from "react";
import { api, type FacultyMember } from "../lib/api";

export function FacultyPage() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .faculty()
      .then(setFaculty)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold text-chep-navy mb-6">Faculty Directory</h1>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : faculty.length === 0 ? (
        <p className="text-gray-500 bg-white rounded-lg border p-8 text-center">No faculty listed yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {faculty.map((f) => (
            <article key={f.id} className="bg-white rounded-lg border p-4 shadow-sm">
              <h2 className="font-semibold text-chep-navy">{f.name}</h2>
              <p className="text-sm text-chep-gold font-medium">{f.designation}</p>
              {f.specialization && (
                <p className="text-sm text-gray-600 mt-2">{f.specialization}</p>
              )}
              {f.subjects && f.subjects.length > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                  Teaching: {f.subjects.join(", ")}
                </p>
              )}
              {f.office_hours && (
                <p className="text-xs text-gray-500 mt-1">Office hours: {f.office_hours}</p>
              )}
              <a href={`mailto:${f.email}`} className="text-sm text-chep-navy mt-2 inline-block hover:underline">
                {f.email}
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
