"use client";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import { StatCardsSkeleton } from "@/components/Skeletons";
import { BarList, DonutChart, money } from "@/components/Charts";
import DateRangeFilter, { type DateRange } from "@/components/DateRangeFilter";

type Stats = {
  totalUsers: number; totalOperators: number; waitingOperators: number;
  totalBatches: number; totalRevenue: number;
  revenueByCategory: { category: string; revenue: number }[];
  ordersByStatus: { status: string; count: number }[];
};

export default function AdminOverview() {
  const [range, setRange] = useState<DateRange>("all");
  const { data, error } = useApi<Stats>(`/api/admin/stats?range=${range}`);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="mt-1 text-sm text-muted">
            {data
              ? data.waitingOperators > 0
                ? `${data.waitingOperators} operator(s) awaiting verification.`
                : "All operators are verified."
              : "Platform analytics at a glance."}
          </p>
        </div>
        <DateRangeFilter value={range} onChange={setRange} />
      </div>

      {error ? (
        <p className="alert alert-error">{error}</p>
      ) : !data ? (
        <div className="grid gap-6" aria-hidden>
          <StatCardsSkeleton />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="skeleton h-72 rounded-box" /><div className="skeleton h-72 rounded-box" />
          </div>
        </div>
      ) : (
        <>
          <StatCards items={[
            ["Total users", data.totalUsers],
            ["Total operators", `${data.totalOperators} (${data.waitingOperators} waiting)`],
            ["Total batches", data.totalBatches],
            ["Total revenue", money(data.totalRevenue)],
          ]} />
          <div className="grid gap-6 lg:grid-cols-2">
            <DonutChart title="Revenue by category" rows={data.revenueByCategory.map((r) => ({ name: r.category, value: r.revenue }))} format={money} />
            <BarList title="Orders by status" rows={data.ordersByStatus.map((r) => ({ name: r.status, value: r.count }))} />
          </div>
        </>
      )}
    </div>
  );
}
