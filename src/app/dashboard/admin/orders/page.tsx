"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";
import Pagination from "@/components/Pagination";
import { TableSkeleton } from "@/components/Skeletons";

type OrderRow = {
  _id: string; batchTitle: string; cropName: string; buyerName: string; buyerEmail: string;
  quantityKg: number; totalAmount: number; tranId: string; status: string; paymentStatus: string; createdAt: string;
};
type Page = { items: OrderRow[]; page: number; totalPages: number };
type Pending = { message: string; action: string; run: () => Promise<void> };

const STATUSES = ["pending", "confirmed", "dispatched", "delivered", "failed", "cancelled"];
const EDITABLE = ["confirmed", "dispatched", "delivered", "cancelled"];
const formatDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function AdminOrders() {
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [orders, setOrders] = useState<Page | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);

  const load = useCallback(() => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (search) params.set("search", search);
    params.set("page", String(page));
    api<Page>(`/api/admin/orders?${params}`).then(setOrders)
      .catch((e) => { setOrders({ items: [], page: 1, totalPages: 0 }); toast.error(e.message); });
  }, [status, search, page]);
  useEffect(load, [load]);

  function changeStatus(o: OrderRow, next: string) {
    setPending({
      message: `Mark "${o.batchTitle}" (${o.buyerName}) as ${next.replace("_", " ")}?`,
      action: "Update status",
      run: async () => {
        try {
          await api(`/api/admin/orders/${o._id}/status`, { method: "PATCH", body: JSON.stringify({ status: next }) });
          toast.success(`Order marked ${next.replace("_", " ")}`);
          load();
        } catch (e) {
          toast.error((e as Error).message);
        }
      },
    });
  }

  return (
    <div className="grid gap-4">
      <div>
        <h1 className="page-title">Orders</h1>
        <p className="mt-1 opacity-70">All pre-orders across every operator.</p>
      </div>

      <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setPage(1); setSearch(query.trim()); }}>
        <input className="input input-sm w-56" placeholder="Search buyer, batch or tran ID" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="select select-sm w-40" value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
        </select>
        <button className="btn btn-primary btn-sm">Search</button>
        {(search || status) && (
          <button type="button" className="btn btn-outline btn-sm"
            onClick={() => { setQuery(""); setSearch(""); setStatus(""); setPage(1); }}>Clear</button>
        )}
      </form>

      {orders === null ? <TableSkeleton rows={5} cols={7} /> : orders.items.length === 0 ? (
        <p>No order matches your search.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Batch</th><th>Buyer</th><th>Kg</th><th>Amount</th><th>Tran ID</th><th>Payment</th><th>Order</th><th>Placed</th><th>Update</th></tr></thead>
            <tbody>
              {orders.items.map((o) => (
                <tr key={o._id}>
                  <td><p className="font-semibold">{o.batchTitle}</p><p className="text-sm opacity-70">{o.cropName}</p></td>
                  <td><p>{o.buyerName}</p><p className="text-sm opacity-70">{o.buyerEmail}</p></td>
                  <td>{o.quantityKg}</td>
                  <td className="whitespace-nowrap">৳{o.totalAmount.toLocaleString()}</td>
                  <td className="font-mono text-xs">{o.tranId}</td>
                  <td><StatusBadge value={o.paymentStatus} /></td>
                  <td><StatusBadge value={o.status} /></td>
                  <td className="whitespace-nowrap">{formatDate(o.createdAt)}</td>
                  <td>
                    <select
                      className="select select-sm w-36"
                      value={EDITABLE.includes(o.status) ? o.status : ""}
                      disabled={!EDITABLE.includes(o.status)}
                      title={EDITABLE.includes(o.status) ? "Change order status" : "This status is set automatically"}
                      onChange={(e) => {
                        const next = e.target.value;
                        e.target.value = EDITABLE.includes(o.status) ? o.status : ""; // reset until confirmed
                        if (next && next !== o.status) changeStatus(o, next);
                      }}
                    >
                      <option value="" disabled>{o.status === "pending" ? "awaiting payment" : o.status}</option>
                      {EDITABLE.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {orders && <Pagination page={orders.page} totalPages={orders.totalPages} onPage={setPage} />}
      {pending && <ConfirmModal message={pending.message} action={pending.action} onConfirm={pending.run} onClose={() => setPending(null)} />}
    </div>
  );
}
