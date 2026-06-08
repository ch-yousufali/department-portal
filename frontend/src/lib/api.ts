const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Request failed");
  }

  return res.json();
}

export const api = {
  signup: (data: { roll_number: string; email: string; password: string; name?: string }) =>
    request("/auth/signup", { method: "POST", body: data }),

  login: (data: { email: string; password: string }) =>
    request<{ access_token: string; refresh_token: string }>("/auth/login", {
      method: "POST",
      body: data,
    }),

  me: (token: string) => request<User>("/auth/me", { token }),

  announcements: (token: string, q?: string) =>
    request<Announcement[]>(`/announcements${q ? `?q=${encodeURIComponent(q)}` : ""}`, { token }),

  createAnnouncement: (token: string, data: AnnouncementCreate) =>
    request<Announcement>("/announcements", { method: "POST", body: data, token }),

  events: () => request<Event[]>("/events"),

  createEvent: (token: string, data: EventCreate) =>
    request<Event>("/events", { method: "POST", body: data, token }),

  rsvpEvent: (token: string, eventId: string) =>
    request(`/events/${eventId}/rsvp`, { method: "POST", token }),

  faculty: () => request<FacultyMember[]>("/faculty"),

  adminUsers: (token: string) => request<User[]>("/admin/users", { token }),

  adminStudents: (token: string) => request<StudentRow[]>("/admin/students", { token }),

  inviteFaculty: (token: string, data: { email: string; name: string; designation: string }) =>
    request("/auth/invite-faculty", { method: "POST", body: data, token }),

  vapidKey: () => request<{ publicKey: string }>("/push/vapid-public-key"),

  subscribePush: (token: string, subscription: object) =>
    request("/push/subscribe", { method: "POST", body: { subscription }, token }),
};

export type UserRole = "student" | "faculty" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  email_verified: boolean;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  created_by: string;
  author_name: string;
  target_semesters: number[] | null;
  target_batch: "all" | "morning" | "evening";
  send_push: boolean;
  send_email: boolean;
  created_at: string;
};

export type AnnouncementCreate = {
  title: string;
  body: string;
  target_semesters: number[] | null;
  target_batch: "all" | "morning" | "evening";
  send_push: boolean;
  send_email: boolean;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  speaker: string;
  date: string;
  start_time: string;
  end_time: string;
  venue: string;
  rsvp_enabled: boolean;
  rsvp_count: number;
};

export type EventCreate = {
  title: string;
  description: string;
  speaker: string;
  date: string;
  start_time: string;
  end_time: string;
  venue: string;
  target_semesters: number[] | null;
  target_batch: "all" | "morning" | "evening";
  rsvp_enabled: boolean;
};

export type FacultyMember = {
  id: string;
  name: string;
  email: string;
  designation: string;
  specialization: string;
  subjects: string[] | null;
  office_hours: string;
  research_interests: string;
  photo_url: string;
};

export type StudentRow = {
  id: string;
  name: string;
  email: string;
  roll_number: string;
  semester: number;
  batch: string;
};
