import { useAuth } from "../lib/auth";

export function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-md">
      <h1 className="text-xl font-bold text-chep-navy mb-6">My Profile</h1>
      <div className="bg-white rounded-lg border p-6 space-y-3">
        <div>
          <p className="text-xs text-gray-500 uppercase">Name</p>
          <p className="font-medium">{user.name}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase">Email</p>
          <p className="font-medium">{user.email}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase">Role</p>
          <p className="font-medium capitalize">{user.role}</p>
        </div>
      </div>
    </div>
  );
}
