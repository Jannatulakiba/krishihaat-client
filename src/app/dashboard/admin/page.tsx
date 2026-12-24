"use client";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import { StatCardsSkeleton } from "@/components/Skeletons";
import { BarList, DonutChart, money } from "@/components/Charts";

type Stats = {
  totalUsers: number; totalOperators: number; waitingOperators: number;
  totalBatches: number; totalRevenue: number;
  revenueByCategory: { category: string; revenue: number }[];
  ordersByStatus: { status: string; count: number }[];
};

export default function AdminOverview() {
  const { data, error } = useApi<Stats>("/api/admin/stats");

  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return (
    <div className="grid gap-6" aria-hidden>
      <div className="skeleton h-9 w-40" />
      <StatCardsSkeleton />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="skeleton h-72 rounded-box" /><div className="skeleton h-72 rounded-box" />
      </div>
    </div>
  );

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="page-title">Overview</h1>
        <p className="mt-1 opacity-70">{data.waitingOperators > 0 ? `${data.waitingOperators} operator(s) awaiting verification.` : "All operators are verified."}</p>
      </div>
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
    </div>
  );
}
