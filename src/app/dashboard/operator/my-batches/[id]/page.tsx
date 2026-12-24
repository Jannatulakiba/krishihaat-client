"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";
import { TableSkeleton } from "@/components/Skeletons";

const EDITABLE = ["confirmed", "dispatched", "delivered", "cancelled"];

type Order = { _id: string; buyerName: string; buyerPhone: string; deliveryDistrict: string; deliveryAddress: string; quantityKg: number; totalAmount: number; status: string; paymentStatus: string };
type Data = {
  batch: { title: string };
  orders: Order[];
  summary: { totalOrders: number; kgSold: number; kgLeft: number; revenue: number };
};
type Pending = { message: string; action: string; run: () => Promise<void> };

export default function BatchOrders() {
  const { id } = useParams<{ id: string }>();
  const { data, error, refetch } = useApi<Data>(`/api/batches/${id}/orders`);
  const [pending, setPending] = useState<Pending | null>(null);

  function changeStatus(o: Order, next: string) {
    setPending({
      message: `Mark ${o.buyerName}'s order (${o.quantityKg} kg) as ${next.replace("_", " ")}?`,
      action: "Update status",
      run: async () => {
        try {
          await api(`/api/orders/${o._id}/status`, { method: "PATCH", body: JSON.stringify({ status: next }) });
          toast.success(`Order marked ${next.replace("_", " ")}`);
          refetch();
        } catch (e) {
          toast.error((e as Error).message);
        }
      },
    });
  }
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!data) return <TableSkeleton rows={4} cols={5} />;
  const { batch, orders, summary } = data;

  return (
    <div className="grid gap-4">
      <h1 className="page-title">{batch.title}</h1>
      <StatCards items={[["Total orders", summary.totalOrders], ["Kg sold", summary.kgSold], ["Kg left", summary.kgLeft], ["Revenue", `৳${summary.revenue}`]]} />
      {orders.length === 0 ? <p>No paid order for this batch yet.</p> : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Buyer</th><th>Phone</th><th>District</th><th>Address</th><th>Kg</th><th>Amount</th><th>Order</th><th>Payment</th><th>Update</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>{o.buyerName}</td><td>{o.buyerPhone}</td><td>{o.deliveryDistrict}</td><td>{o.deliveryAddress}</td>
                  <td>{o.quantityKg}</td><td>৳{o.totalAmount}</td>
                  <td><StatusBadge value={o.status} /></td><td><StatusBadge value={o.paymentStatus} /></td>
                  <td>
                    <select
                      className="select select-sm w-36"
                      value={EDITABLE.includes(o.status) ? o.status : ""}
                      disabled={!EDITABLE.includes(o.status)}
                      title={EDITABLE.includes(o.status) ? "Change order status" : "This status is set automatically"}
                      onChange={(e) => {
                        const next = e.target.value;
                        e.target.value = EDITABLE.includes(o.status) ? o.status : ""; // reset until confirmed
                        if (next && next !== o.status) changeStatus(o, next);
                      }}
                    >
                      <option value="" disabled>{o.status === "pending" ? "awaiting payment" : o.status}</option>
                      {EDITABLE.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pending && <ConfirmModal message={pending.message} action={pending.action} onConfirm={pending.run} onClose={() => setPending(null)} />}
    </div>
  );
}