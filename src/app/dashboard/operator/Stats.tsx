"use client";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";

type Data = { totalBatches: number; openBatches: number; totalKgSold: number; totalRevenue: number };

export default function Stats() {
  const { data, error } = useApi<Data>("/api/operator/stats");
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return <span className="loading loading-dots" />;
  return <StatCards items={[["Total batches", data.totalBatches], ["Open batches", data.openBatches], ["Total kg sold", `${data.totalKgSold} kg`], ["Total revenue", `৳${data.totalRevenue}`]]} />;
}