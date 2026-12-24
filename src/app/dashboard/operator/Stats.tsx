"use client";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import { StatCardsSkeleton } from "@/components/Skeletons";
import { BarList } from "@/components/Charts";
import DateRangeFilter, { type DateRange } from "@/components/DateRangeFilter";

type Data = {
  totalBatches: number; openBatches: number; totalKgSold: number; totalRevenue: number;
  batchesByStatus?: { status: string; count: number }[];
};

export default function Stats() {
  const [range, setRange] = useState<DateRange>("all");
  const { data, error } = useApi<Data>(`/api/operator/stats?range=${range}`);

  return (
    <div className="grid gap-6">
      <div className="flex justify-end">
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
            ["Total batches", data.totalBatches],
            ["Open batches", data.openBatches],
            ["Total kg sold", `${data.totalKgSold} kg`],
            ["Total revenue", `৳${data.totalRevenue.toLocaleString()}`],
          ]} />
          <BarList title="Batches by status" rows={(data.batchesByStatus ?? []).map((r) => ({ name: r.status, value: r.count }))} />
        </>
      )}
    </div>
  );
}
