"use client";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/batches";
import type { Batch } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";
import { TableSkeleton } from "@/components/Skeletons";

export default function AllBatches() {
  const [status, setStatus] = useState("");
  const { data, error } = useApi<Batch[]>(`/api/admin/batches?status=${status}`);

  return (
    <div className="grid gap-4">
      <h1 className="page-title">All batches</h1>
      <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className="select max-w-xs">
        <option value="">All statuses</option><option value="open">Open</option><option value="dispatched">Dispatched</option>
        <option value="delivered">Delivered</option><option value="cancelled">Cancelled</option>
      </select>
      {error ? <p className="alert alert-error">{error}</p> : !data ? <TableSkeleton rows={5} cols={6} /> : data.length === 0 ? <p>No batch found.</p> : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Batch</th><th>Operator</th><th>Crop</th><th>Harvest</th><th>Sold / Total</th><th>Status</th></tr></thead>
            <tbody>
              {data.map((b) => (
                <tr key={b._id}>
                  <td>{b.title}</td><td>{b.farmName} ({b.operatorName})</td><td>{b.cropName}</td>
                  <td className="whitespace-nowrap">{formatDate(b.harvestDate)}</td>
                  <td>{b.totalKg - b.availableKg} / {b.totalKg} kg</td><td><StatusBadge value={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}