"use client";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import { StatCardsSkeleton } from "@/components/Skeletons";
import { BarList } from "@/components/Charts";

type Stats = {
  totalOrders: number; activeOrders: number; totalKg: number; totalSpent: number;
  ordersByStatus?: { status: string; count: number }[];
};

export default function UserOverview() {
  const { data, error } = useApi<Stats>("/api/user/stats");
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return (
    <div className="grid gap-6" aria-hidden>
      <div className="skeleton h-9 w-40" />
      <StatCardsSkeleton />
      <div className="skeleton h-64 rounded-box" />
    </div>
  );

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="page-title">Overview</h1>
        <p className="mt-1 opacity-70">Your pre-orders at a glance.</p>
      </div>
      <StatCards items={[
        ["Total orders", data.totalOrders], ["Active orders", data.activeOrders],
        ["Total kg purchased", `${data.totalKg} kg`], ["Total spent", `৳${data.totalSpent}`],
      ]} />
      <BarList title="Orders by status" rows={(data.ordersByStatus ?? []).map((r) => ({ name: r.status, value: r.count }))} />
    </div>
  );
}
