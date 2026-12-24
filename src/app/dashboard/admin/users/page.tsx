"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";
import Pagination from "@/components/Pagination";
import { TableSkeleton } from "@/components/Skeletons";

type UserRow = {
  _id: string; name: string; email: string; role: string;
  isVerified?: boolean; district?: string; image?: string; createdAt?: string;
};
type Page = { items: UserRow[]; page: number; totalPages: number };
type Pending = { message: string; action: string; run: () => Promise<void> };

const ROLES = ["user", "operator", "admin"];
const formatDate = (d?: string) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");

export default function AdminUsers() {
  const { data: session } = authClient.useSession();
  const meEmail = session?.user.email;

  const [role, setRole] = useState("");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState<Page | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);

  const load = useCallback(() => {
    const params = new URLSearchParams();
    if (role) params.set("role", role);
    if (search) params.set("search", search);
    params.set("page", String(page));
    api<Page>(`/api/admin/users?${params}`).then(setUsers)
      .catch((e) => { setUsers({ items: [], page: 1, totalPages: 0 }); toast.error(e.message); });
  }, [role, search, page]);
  useEffect(load, [load]);

  async function patch(path: string, body: object, message: string) {
    try {
      await api(path, { method: "PATCH", body: JSON.stringify(body) });
      toast.success(message);
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  const changeRole = (u: UserRow, role: string) => setPending({
    message: `Change ${u.name} from ${u.role} to ${role}? This changes what they can access.`,
    action: "Change role",
    run: () => patch(`/api/admin/users/${u._id}/role`, { role }, `Role changed to ${role}`),
  });

  const toggleVerified = (u: UserRow) => setPending({
    message: `${u.isVerified ? "Unverify" : "Verify"} ${u.name}?`,
    action: u.isVerified ? "Unverify" : "Verify",
    run: () => patch(`/api/admin/users/${u._id}/verify`, { isVerified: !u.isVerified },
      u.isVerified ? "Operator unverified" : "Operator verified"),
  });

  return (
    <div className="grid gap-4">
      <div>
        <h1 className="page-title">Users</h1>
        <p className="mt-1 opacity-70">{users ? `${users.items.length} user(s) on this page` : "Loading…"}</p>
      </div>

      <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setPage(1); setSearch(query.trim()); }}>
        <input className="input input-sm w-56" placeholder="Search name or email" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="select select-sm w-36" value={role} onChange={(e) => { setPage(1); setRole(e.target.value); }}>
          <option value="">All roles</option>
          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <button className="btn btn-primary btn-sm">Search</button>
        {(search || role) && (
          <button type="button" className="btn btn-outline btn-sm"
            onClick={() => { setQuery(""); setSearch(""); setRole(""); setPage(1); }}>Clear</button>
        )}
      </form>

      {users === null ? <TableSkeleton rows={5} cols={6} /> : users.items.length === 0 ? (
        <p>No user matches your search.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>User</th><th>Role</th><th>Verification</th><th>District</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {users.items.map((u) => (
                <tr key={u._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      {u.image
                        ? <img src={u.image} alt="" className="h-9 w-9 rounded-full object-cover" />
                        : <span className="grid h-9 w-9 place-content-center rounded-full bg-base-200 font-bold">{u.name?.[0]?.toUpperCase()}</span>}
                      <div><p className="font-semibold">{u.name}</p><p className="text-sm opacity-70">{u.email}</p></div>
                    </div>
                  </td>
                  <td><StatusBadge value={u.role} /></td>
                  <td><StatusBadge value={u.role === "operator" ? (u.isVerified ? "verified" : "unverified") : "active"} /></td>
                  <td>{u.district || "—"}</td>
                  <td className="whitespace-nowrap">{formatDate(u.createdAt)}</td>
                  <td>
                    <div className="flex flex-wrap items-center gap-2">
                      {u.role === "operator" && (
                        <button className="btn btn-sm btn-outline" onClick={() => toggleVerified(u)}>
                          {u.isVerified ? "Unverify" : "Verify"}
                        </button>
                      )}
                      <select
                        className="select select-sm w-28"
                        value={u.role}
                        disabled={u.email === meEmail}
                        title={u.email === meEmail ? "You cannot change your own role" : "Change role"}
                        onChange={(e) => {
                          const next = e.target.value;
                          e.target.value = u.role; // reset until confirmed
                          if (next !== u.role) changeRole(u, next);
                        }}
                      >
                        {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {users && <Pagination page={users.page} totalPages={users.totalPages} onPage={setPage} />}
      {pending && <ConfirmModal message={pending.message} action={pending.action} onConfirm={pending.run} onClose={() => setPending(null)} />}
    </div>
  );
}
