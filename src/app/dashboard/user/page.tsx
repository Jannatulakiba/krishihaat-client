"use client";
import { useApi } from "@/lib/useApi";

type Stats = { totalOrders: number; activeOrders: number; totalKg: number; totalSpent: number };

export default function UserOverview() {
  const { data, error } = useApi<Stats>("/api/user/stats");
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return <span className="loading loading-dots" />;

  const cards = [
    ["Total orders", data.totalOrders], ["Active orders", data.activeOrders],
    ["Total kg purchased", `${data.totalKg} kg`], ["Total spent", `৳${data.totalSpent}`],
  ];
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-box border border-base-300 p-4"><p>{label}</p><p className="text-3xl font-bold text-primary">{value}</p></div>
        ))}
      </div>
    </div>
  );
}