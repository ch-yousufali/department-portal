import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api";

export function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    roll_number: "",
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.signup({
        ...form,
        roll_number: form.roll_number.trim().toUpperCase(),
      });
      navigate("/login", { state: { message: "Account created. Please sign in." } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="bg-white rounded-xl shadow-md border p-8">
        <h1 className="text-2xl font-bold text-chep-navy">Student registration</h1>
        <p className="text-sm text-gray-600 mt-1">Use your department roll number</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Roll number</label>
            <input
              required
              placeholder="BS-CP-24-M-01"
              value={form.roll_number}
              onChange={(e) => setForm({ ...form, roll_number: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 uppercase"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Full name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-chep-navy text-white py-2.5 rounded-lg font-medium disabled:opacity-50"
          >
            {submitting ? "Creating account…" : "Register"}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          <Link to="/login" className="text-chep-navy hover:underline">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
