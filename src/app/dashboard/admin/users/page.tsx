"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Row = { _id: string; name: string; email: string; image?: string; role: string; district?: string; farmName?: string; isVerified?: boolean; createdAt: string };

export default function UsersPage() {
  const [role, setRole] = useState("");
  const [users, setUsers] = useState<Row[] | null>(null);

  const load = useCallback(() => {
    api<Row[]>(`/api/admin/users?role=${role}`).then(setUsers).catch((e) => { setUsers([]); toast.error(e.message); });
  }, [role]);
  useEffect(load, [load]);

  async function verify(u: Row) {
    try {
      await api(`/api/admin/users/${u._id}/verify`, { method: "PATCH", body: JSON.stringify({ isVerified: !u.isVerified }) });
      toast.success(u.isVerified ? "Operator unverified" : "Operator verified");
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Manage users</h1>
      <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role" className="select max-w-xs">
        <option value="">All roles</option><option value="user">User</option><option value="operator">Operator</option><option value="admin">Admin</option>
      </select>
      {users === null ? <span className="loading loading-dots" /> : users.length === 0 ? <p>No user found.</p> : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>District</th><th>Joined</th><th>Verification</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="flex items-center gap-2">
                    {u.image && <img src={u.image} alt="" className="h-8 w-8 rounded-full object-cover" />}
                    {u.name}
                  </td>
                  <td>{u.email}</td><td className="capitalize">{u.role}</td><td>{u.district}</td>
                  <td>{new Date(u.createdAt).toLocaleDateString("en-GB")}</td>
                  <td>{u.role === "operator" && (
                    <button onClick={() => verify(u)} className={`btn btn-sm ${u.isVerified ? "" : "btn-primary"}`}>{u.isVerified ? "Unverify" : "Verify"}</button>
                  )}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}