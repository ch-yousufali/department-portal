import { FormEvent, useEffect, useState } from "react";
import { api, type StudentRow, type User } from "../../lib/api";
import { useAuth } from "../../lib/auth";

export function UserManagement() {
  const { token, user } = useAuth();
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [invite, setInvite] = useState({ name: "", email: "", designation: "Lecturer" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token || user?.role !== "admin") return;
    Promise.all([api.adminStudents(token), api.adminUsers(token)])
      .then(([s, u]) => {
        setStudents(s);
        setUsers(u);
      })
      .catch(console.error);
  }, [token, user]);

  if (user?.role !== "admin") {
    return <p className="text-gray-500">Admin access required.</p>;
  }

  const handleInvite = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      await api.inviteFaculty(token, invite);
      setMessage(`Invited ${invite.email}`);
      setInvite({ name: "", email: "", designation: "Lecturer" });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Invite failed");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-chep-navy mb-4">User Management</h1>

        <h2 className="font-medium mb-2">Invite faculty</h2>
        <form onSubmit={handleInvite} className="bg-white border rounded-lg p-4 flex flex-wrap gap-3 items-end">
          <input
            placeholder="Name"
            required
            value={invite.name}
            onChange={(e) => setInvite({ ...invite, name: e.target.value })}
            className="border rounded px-3 py-2"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={invite.email}
            onChange={(e) => setInvite({ ...invite, email: e.target.value })}
            className="border rounded px-3 py-2"
          />
          <input
            placeholder="Designation"
            value={invite.designation}
            onChange={(e) => setInvite({ ...invite, designation: e.target.value })}
            className="border rounded px-3 py-2"
          />
          <button type="submit" className="bg-chep-navy text-white px-4 py-2 rounded">
            Send invite
          </button>
        </form>
        {message && <p className="text-sm mt-2 text-chep-navy">{message}</p>}
      </div>

      <div>
        <h2 className="font-medium mb-2">Registered students ({students.length})</h2>
        <div className="bg-white border rounded-lg overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3">Roll</th>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Semester</th>
                <th className="text-left p-3">Batch</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="p-3 font-mono text-xs">{s.roll_number}</td>
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.semester}</td>
                  <td className="p-3 capitalize">{s.batch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="font-medium mb-2">All users ({users.length})</h2>
        <ul className="bg-white border rounded-lg divide-y">
          {users.map((u) => (
            <li key={u.id} className="p-3 flex justify-between text-sm">
              <span>{u.name} · {u.email}</span>
              <span className="capitalize text-gray-500">{u.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
