"use client";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/batches";
import StatusBadge from "@/components/StatusBadge";
import Pagination from "@/components/Pagination";
import { TableSkeleton } from "@/components/Skeletons";

type Payment = { _id: string; cropName: string; amount: number; tranId: string; cardType?: string; status: string; createdAt: string };
type Page = { items: Payment[]; page: number; totalPages: number };

export default function PaymentHistory() {
  const [page, setPage] = useState(1);
  const { data, error } = useApi<Page>(`/api/payments/my?page=${page}`);

  return (
    <div className="grid gap-4">
      <h1 className="page-title">Payment history</h1>
      {error ? <p className="alert alert-error">{error}</p> : !data ? <TableSkeleton rows={4} cols={5} /> : data.items.length === 0 ? <p>No payment yet.</p> : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Crop</th><th>Amount</th><th>Transaction ID</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {data.items.map((p) => (
                <tr key={p._id}>
                  <td>{p.cropName}</td><td>৳{p.amount}</td><td>{p.tranId}</td><td>{p.cardType || "None"}</td>
                  <td><StatusBadge value={p.status} /></td><td className="whitespace-nowrap">{formatDate(p.createdAt)}</td>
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
