import type { Batch, BatchPage } from "./types";

const API = process.env.NEXT_PUBLIC_API_URL;

export async function getBatches(query: string): Promise<BatchPage> {
  const res = await fetch(`${API}/api/batches?${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load batches");
  return res.json();
}

export async function getBatch(id: string): Promise<Batch | null> {
  const res = await fetch(`${API}/api/batches/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Could not load this batch");
  return res.json();
}

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });