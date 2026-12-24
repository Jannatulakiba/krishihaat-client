"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/batches";
import type { Batch } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";
import Pagination from "@/components/Pagination";
import { TableSkeleton } from "@/components/Skeletons";
import BatchForm from "../add-batch/BatchForm";

type Pending = { message: string; action: string; run: () => void };
type Page = { items: Batch[]; page: number; totalPages: number };

export default function MyBatches() {
  const [batches, setBatches] = useState<Page | null>(null);
  const [editing, setEditing] = useState<Batch | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [page, setPage] = useState(1);

  const load = useCallback(() => {
    api<Page>(`/api/batches/mine?page=${page}`).then(setBatches)
      .catch((e) => { setBatches({ items: [], page: 1, totalPages: 0 }); toast.error(e.message); });
  }, [page]);
  useEffect(load, [load]);

  async function send(path: string, method: string, message: string, body?: object) {
    setPending(null);
    try {
      await api(path, { method, body: body ? JSON.stringify(body) : undefined });
      toast.success(message);
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }
  const setStatus = (b: Batch, status: string) => send(`/api/batches/${b._id}/status`, "PATCH", `Batch ${status}`, { status });

  return (
    <div className="grid gap-4">
      <h1 className="page-title">My batches</h1>

      {editing && (
        <div className="rounded-box border border-base-300 p-4">
          <div className="mb-3 flex justify-between"><h2 className="text-xl font-semibold">Edit batch</h2><button className="btn btn-sm btn-outline" onClick={() => setEditing(null)}>Close</button></div>
          <BatchForm key={editing._id} batch={editing} onSaved={() => { setEditing(null); load(); }} />
        </div>
      )}

      {batches === null ? <TableSkeleton rows={4} cols={7} /> : batches.items.length === 0 ? (
        <p>No batch yet. <Link href="/dashboard/operator/add-batch" className="link link-primary">Add your first batch</Link></p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Image</th><th>Batch</th><th>Harvest</th><th>Sold / Total</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {batches.items.map((b) => (
                <tr key={b._id}>
                  <td><img src={b.image} alt="" className="h-12 w-12 rounded-field object-cover" /></td>
                  <td><p className="font-semibold">{b.title}</p><p>{b.cropName}</p></td>
                  <td className="whitespace-nowrap">{formatDate(b.harvestDate)}</td>
                  <td>{b.totalKg - b.availableKg} / {b.totalKg} kg</td><td>৳{b.pricePerKg}</td>
                  <td><StatusBadge value={b.status} /></td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/dashboard/operator/my-batches/${b._id}`} className="btn btn-sm btn-outline">View Orders</Link>
                      {b.status === "open" && <>
                        <button className="btn btn-sm btn-outline" onClick={() => setEditing(b)}>Edit</button>
                        <button className="btn btn-sm btn-primary" onClick={() => setStatus(b, "dispatched")}>Mark Dispatched</button>
                        <button className="btn btn-sm btn-outline btn-error" onClick={() => setPending({ message: `Cancel ${b.title}? Paid orders will become Refund Pending. This cannot be undone.`, action: "Cancel batch", run: () => setStatus(b, "cancelled") })}>Cancel Batch</button>
                      </>}
                      {b.status === "dispatched" && <button className="btn btn-sm btn-primary" onClick={() => setStatus(b, "delivered")}>Mark Delivered</button>}
                      <button className="btn btn-sm btn-error" onClick={() => setPending({ message: `Delete ${b.title}? This cannot be undone.`, action: "Delete", run: () => send(`/api/batches/${b._id}`, "DELETE", "Batch deleted") })}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {batches && <Pagination page={batches.page} totalPages={batches.totalPages} onPage={setPage} />}
      {pending && <ConfirmModal message={pending.message} action={pending.action} onConfirm={pending.run} onClose={() => setPending(null)} />}
    </div>
  );
}