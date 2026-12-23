import PaymentStopped from "@/components/PaymentStopped";
import { requireRole } from "@/lib/guard";

export default async function Page({ searchParams }: { searchParams: Promise<{ batch?: string }> }) {
  await requireRole("user");
  return <PaymentStopped title="Payment cancelled" batch={(await searchParams).batch} />;
}