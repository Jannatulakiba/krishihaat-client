"use client";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/batches";
import StatusBadge from "@/components/StatusBadge";
import { TableSkeleton } from "@/components/Skeletons";

type Data = {
  totalRevenue: number;
  payments: { _id: string; tranId: string; buyerEmail: string; operatorEmail: string; cropName: string; amount: number; cardType?: string; status: string; createdAt: string }[];
};

export default function Transactions() {
  const [status, setStatus] = useState("");
  const { data, error } = useApi<Data>(`/api/admin/payments?status=${status}`);

  return (
    <div className="grid gap-4">
      <h1 className="page-title">Transactions</h1>
      {data && <p className="text-lg">Total valid revenue: <strong>৳{data.totalRevenue}</strong></p>}
      <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className="select max-w-xs">
        <option value="">All statuses</option><option value="VALID">Valid</option><option value="FAILED">Failed</option><option value="CANCELLED">Cancelled</option>
      </select>
      {error ? <p className="alert alert-error">{error}</p> : !data ? <TableSkeleton rows={5} cols={6} /> : data.payments.length === 0 ? <p>No transaction found.</p> : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Transaction ID</th><th>Buyer</th><th>Operator</th><th>Crop</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {data.payments.map((p) => (
                <tr key={p._id}>
                  <td>{p.tranId}</td><td>{p.buyerEmail}</td><td>{p.operatorEmail}</td><td>{p.cropName}</td>
                  <td>৳{p.amount}</td><td>{p.cardType || "None"}</td><td><StatusBadge value={p.status} /></td>
                  <td className="whitespace-nowrap">{formatDate(p.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}