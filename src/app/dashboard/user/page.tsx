"use client";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import { StatCardsSkeleton } from "@/components/Skeletons";
import { BarList } from "@/components/Charts";
import DateRangeFilter, { type DateRange } from "@/components/DateRangeFilter";

type Stats = {
  totalOrders: number; activeOrders: number; totalKg: number; totalSpent: number;
  ordersByStatus?: { status: string; count: number }[];
};

export default function UserOverview() {
  const [range, setRange] = useState<DateRange>("all");
  const { data, error } = useApi<Stats>(`/api/user/stats?range=${range}`);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="mt-1 text-sm text-muted">Your pre-orders at a glance.</p>
        </div>
        <DateRangeFilter value={range} onChange={setRange} />
      </div>

      {error ? (
        <p className="alert alert-error">{error}</p>
      ) : !data ? (
        <div className="grid gap-6" aria-hidden>
          <StatCardsSkeleton />
          <div className="skeleton h-64 rounded-box" />
        </div>
      ) : (
        <>
          <StatCards items={[
            ["Total orders", data.totalOrders],
            ["Active orders", data.activeOrders],
            ["Total kg purchased", `${data.totalKg} kg`],
            ["Total spent", `৳${data.totalSpent.toLocaleString()}`],
          ]} />
          <BarList title="Orders by status" rows={(data.ordersByStatus ?? []).map((r) => ({ name: r.status, value: r.count }))} />
        </>
      )}
    </div>
  );
}
