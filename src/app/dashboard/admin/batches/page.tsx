"use client";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/batches";
import type { Batch } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";
import Pagination from "@/components/Pagination";
import { TableSkeleton } from "@/components/Skeletons";

type Page = { items: Batch[]; page: number; totalPages: number };

export default function AllBatches() {
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (search) params.set("search", search);
  params.set("page", String(page));
  const { data, error } = useApi<Page>(`/api/admin/batches?${params}`);

  return (
    <div className="grid gap-4">
      <h1 className="page-title">All batches</h1>
      <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setPage(1); setSearch(query.trim()); }}>
        <input className="input input-sm w-56" placeholder="Search title, crop or district" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }} aria-label="Filter by status" className="select select-sm w-40">
          <option value="">All statuses</option><option value="open">Open</option><option value="dispatched">Dispatched</option>
          <option value="delivered">Delivered</option><option value="cancelled">Cancelled</option>
        </select>
        <button className="btn btn-primary btn-sm">Search</button>
        {(search || status) && (
          <button type="button" className="btn btn-outline btn-sm"
            onClick={() => { setQuery(""); setSearch(""); setStatus(""); setPage(1); }}>Clear</button>
        )}
      </form>
      {error ? <p className="alert alert-error">{error}</p> : !data ? <TableSkeleton rows={5} cols={6} /> : data.items.length === 0 ? <p>No batch found.</p> : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Batch</th><th>Operator</th><th>Crop</th><th>Harvest</th><th>Sold / Total</th><th>Status</th></tr></thead>
            <tbody>
              {data.items.map((b) => (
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
      {data && <Pagination page={data.page} totalPages={data.totalPages} onPage={setPage} />}
    </div>
  );
}
