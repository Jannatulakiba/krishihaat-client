"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import Field from "@/components/Field";
import StatusBadge from "@/components/StatusBadge";
import { TableSkeleton } from "@/components/Skeletons";

type Crop = { _id: string; name: string; category: string; image: string; season?: string; description?: string; isActive: boolean };

export default function CropsPage() {
  const [crops, setCrops] = useState<Crop[] | null>(null);
  const [editing, setEditing] = useState<Crop | null>(null);
  const [deleting, setDeleting] = useState<Crop | null>(null);
  const [formKey, setFormKey] = useState(0);

  const load = useCallback(() => {
    api<Crop[]>("/api/crops").then(setCrops).catch((e) => { setCrops([]); toast.error(e.message); });
  }, []);
  useEffect(load, [load]);

  async function run(path: string, method: string, body: object | null, message: string) {
    try {
      await api(path, { method, body: body ? JSON.stringify(body) : undefined });
      toast.success(message);
      load();
      return true;
    } catch (e) {
      toast.error((e as Error).message);
      return false;
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const ok = editing
      ? await run(`/api/crops/${editing._id}`, "PATCH", data, "Crop updated")
      : await run("/api/crops", "POST", data, "Crop added");
    if (ok) { setEditing(null); setFormKey((k) => k + 1); }
  }

  return (
    <div className="grid gap-6">
      <h1 className="page-title">Manage crops</h1>
      <form key={editing?._id ?? formKey} onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
        <Field label="Name" name="name" defaultValue={editing?.name} required />
        <label className="grid gap-1"><span className="font-medium">Category</span>
          <select name="category" className="select w-full" defaultValue={editing?.category}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <Field label="Image URL" name="image" type="url" defaultValue={editing?.image} required />
        <Field label="Season" name="season" defaultValue={editing?.season} required />
        <div className="md:col-span-2"><Field label="Description" name="description" defaultValue={editing?.description} required /></div>
        <div className="flex gap-2 md:col-span-2">
          <button className="btn btn-primary">{editing ? "Save changes" : "Add crop"}</button>
          {editing && <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button>}
        </div>
      </form>

      {crops === null ? <TableSkeleton rows={5} cols={6} /> : crops.length === 0 ? <p>No crop yet. Add the first one above.</p> : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Season</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {crops.map((c) => (
                <tr key={c._id}>
                  <td><img src={c.image} alt="" className="h-12 w-12 rounded-field object-cover" /></td>
                  <td>{c.name}</td><td>{c.category}</td><td>{c.season}</td>
                  <td><StatusBadge value={c.isActive ? "active" : "inactive"} /></td>
                  <td className="flex gap-2">
                    <button className="btn btn-sm btn-outline" onClick={() => setEditing(c)}>Edit</button>
                    <button className="btn btn-sm btn-outline" onClick={() => run(`/api/crops/${c._id}`, "PATCH", { isActive: !c.isActive }, "Status updated")}>
                      {c.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button className="btn btn-sm btn-error" onClick={() => setDeleting(c)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {deleting && (
        <dialog open className="modal modal-open">
          <div className="modal-box">
            <p>Delete {deleting.name}? This cannot be undone.</p>
            <div className="modal-action">
              <button className="btn btn-outline" onClick={() => setDeleting(null)}>Keep</button>
              <button className="btn btn-error" onClick={async () => { await run(`/api/crops/${deleting._id}`, "DELETE", null, "Crop deleted"); setDeleting(null); }}>Delete</button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}