import { notFound } from "next/navigation";
import { requireRole } from "@/lib/guard";
import Receipt from "./Receipt";

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ tran?: string; soldout?: string }> }) {
  await requireRole("user");
  const { tran, soldout } = await searchParams;
  if (!tran) notFound();
  return (
    <section className="mx-auto max-w-lg px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">{soldout ? "Payment received, batch sold out" : "Your pre-order is confirmed"}</h1>
      <Receipt tran={tran} soldOut={!!soldout} />
    </section>
  );
}