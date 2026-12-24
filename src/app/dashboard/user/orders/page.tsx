"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Search } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/batches";
import StatusBadge from "@/components/StatusBadge";
import Pagination from "@/components/Pagination";
import { TableSkeleton } from "@/components/Skeletons";

type Order = {
  _id: string;
  image: string;
  batchTitle: string;
  farmName: string;
  quantityKg: number;
  totalAmount: number;
  harvestDate: string;
  status: string;
  paymentStatus: string;
};
type Page = { items: Order[]; page: number; totalPages: number };

const filters: [string, string][] = [
  ["", "All"],
  ["confirmed", "Confirmed"],
  ["dispatched", "Dispatched"],
  ["delivered", "Delivered"],
  ["cancelled", "Cancelled"],
  ["failed", "Failed"],
];

function OrderProgress({ status }: { status: string }) {
  if (status === "failed" || status === "cancelled" || status === "pending") {
    return <StatusBadge value={status} />;
  }
  const activeStep = status === "delivered" ? 3 : status === "dispatched" ? 2 : 1;
  const label = status === "delivered" ? "Delivered" : status === "dispatched" ? "Dispatched" : "Confirmed";

  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <div className="flex items-center">
        {[1, 2, 3].map((step) => {
          const done = status === "delivered" || step < activeStep;
          const current = step === activeStep && status !== "delivered";
          return (
            <div key={step} className="flex items-center">
              <span
                className={`grid h-5 w-5 place-content-center rounded-full text-[11px] font-semibold transition-colors ${
                  done || current
                    ? "bg-primary text-primary-content"
                    : "border border-base-300 bg-surface text-muted"
                }`}
              >
                {done ? <Check size={12} strokeWidth={3} aria-hidden /> : step}
              </span>
              {step < 3 && (
                <span className={`h-[2px] w-4 ${step < activeStep || status === "delivered" ? "bg-primary" : "bg-base-300"}`} />
              )}
            </div>
          );
        })}
      </div>
      <span className="text-xs font-semibold text-base-content">{label}</span>
    </div>
  );
}

export default function MyOrders() {
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const params = new URLSearchParams();
  if (status) params.set("status", status);
  params.set("page", String(page));
  const { data, error } = useApi<Page>(`/api/orders/my?${params}`);

  const visibleItems = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    if (!q) return data.items;
    return data.items.filter(
      (o) =>
        o.batchTitle.toLowerCase().includes(q) ||
        o.farmName.toLowerCase().includes(q)
    );
  }, [data, search]);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="page-title">My orders</h1>
        <p className="mt-1 text-sm text-muted">Every pre-order you placed. Track progress and payment status here.</p>
      </div>

      {/* Filter pills + search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-base-300 bg-surface p-1 shadow-xs">
          {filters.map(([value, label]) => {
            const active = status === value;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setPage(1);
                  setStatus(value);
                }}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-content shadow-xs"
                    : "text-base-content/80 hover:bg-base-200 hover:text-base-content"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <label className="relative w-full lg:w-64">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by crop or farm"
            aria-label="Search by crop or farm"
            className="input input-sm h-10 w-full rounded-full pl-9 pr-4"
          />
        </label>
      </div>

      {error ? (
        <p className="alert alert-error">{error}</p>
      ) : !data ? (
        <div className="surface-card p-4">
          <TableSkeleton rows={6} cols={6} />
        </div>
      ) : visibleItems.length === 0 ? (
        <div className="surface-card grid justify-items-center gap-3 p-12 text-center">
          <p className="text-muted">No order matches this view yet.</p>
          <Link href="/batches" className="btn btn-accent btn-sm font-semibold">Browse harvests</Link>
        </div>
      ) : (
        <div className="surface-card overflow-x-auto">
          <table className="table">
            <thead className="bg-base-200/70 text-xs font-semibold uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3.5">Batch</th>
                <th className="py-3.5">Farm</th>
                <th className="py-3.5">Kg</th>
                <th className="py-3.5">Total</th>
                <th className="py-3.5">Harvest</th>
                <th className="py-3.5">Progress</th>
                <th className="py-3.5">Payment</th>
              </tr>
            </thead>
            <tbody>
              {visibleItems.map((o) => (
                <tr key={o._id} className="border-base-300/70 transition-colors hover:bg-base-200/40">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={o.image}
                        alt=""
                        className="h-11 w-16 shrink-0 rounded-xl border border-base-300/60 bg-base-200 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-base-content">{o.batchTitle}</p>
                        {o.status === "cancelled" && o.paymentStatus === "refund_pending" && (
                          <p className="text-xs font-medium text-error">Batch cancelled by the farmer. Your refund is pending.</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap text-sm text-muted">{o.farmName}</td>
                  <td className="whitespace-nowrap text-sm font-medium">{o.quantityKg} kg</td>
                  <td className="whitespace-nowrap text-sm font-semibold text-base-content">৳{o.totalAmount.toLocaleString()}</td>
                  <td className="whitespace-nowrap text-sm text-muted">{formatDate(o.harvestDate)}</td>
                  <td className="whitespace-nowrap"><OrderProgress status={o.status} /></td>
                  <td className="whitespace-nowrap"><StatusBadge value={o.paymentStatus} /></td>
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
