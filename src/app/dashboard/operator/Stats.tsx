"use client";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import { StatCardsSkeleton } from "@/components/Skeletons";
import { BarList } from "@/components/Charts";

type Data = {
  totalBatches: number; openBatches: number; totalKgSold: number; totalRevenue: number;
  batchesByStatus?: { status: string; count: number }[];
};

export default function Stats() {
  const { data, error } = useApi<Data>("/api/operator/stats");
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return (
    <div className="grid gap-6" aria-hidden>
      <StatCardsSkeleton />
      <div className="skeleton h-64 rounded-box" />
    </div>
  );
  return (
    <div className="grid gap-6">
      <StatCards items={[["Total batches", data.totalBatches], ["Open batches", data.openBatches], ["Total kg sold", `${data.totalKgSold} kg`], ["Total revenue", `৳${data.totalRevenue}`]]} />
      <BarList title="Batches by status" rows={(data.batchesByStatus ?? []).map((r) => ({ name: r.status, value: r.count }))} />
    </div>
  );
}
