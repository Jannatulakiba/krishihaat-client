"use client";
import { useState } from "react";
import Link from "next/link";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/batches";
import StatusBadge from "@/components/StatusBadge";
import Pagination from "@/components/Pagination";
import { TableSkeleton } from "@/components/Skeletons";

type Order = { _id: string; image: string; batchTitle: string; farmName: string; quantityKg: number; totalAmount: number; harvestDate: string; status: string; paymentStatus: string };
type Page = { items: Order[]; page: number; totalPages: number };
const filters = ["confirmed", "dispatched", "delivered", "cancelled", "failed"];

export default function MyOrders() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  params.set("page", String(page));
  const { data, error } = useApi<Page>(`/api/orders/my?${params}`);

  return (
    <div className="grid gap-4">
      <h1 className="page-title">My orders</h1>
      <select value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }} aria-label="Filter by status" className="select max-w-xs capitalize">
        <option value="">All</option>
        {filters.map((f) => <option key={f} value={f}>{f}</option>)}
      </select>
      {error ? <p className="alert alert-error">{error}</p> : !data ? <TableSkeleton rows={5} cols={5} /> : data.items.length === 0 ? (
        <p>No order here yet. <Link href="/batches" className="link link-primary">Browse harvests</Link></p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Image</th><th>Batch</th><th>Farm</th><th>Kg</th><th>Total</th><th>Harvest</th><th>Order</th><th>Payment</th></tr></thead>
            <tbody>
              {data.items.map((o) => (
                <tr key={o._id}>
                  <td><img src={o.image} alt="" className="h-12 w-12 rounded-field object-cover" /></td>
                  <td>{o.batchTitle}</td><td>{o.farmName}</td><td>{o.quantityKg}</td><td>৳{o.totalAmount}</td>
                  <td className="whitespace-nowrap">{formatDate(o.harvestDate)}</td>
                  <td><StatusBadge value={o.status} /></td><td><StatusBadge value={o.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data && <Pagination page={data.page} totalPages={data.totalPages} onPage={setPage} />}
    </div>
  );
}
