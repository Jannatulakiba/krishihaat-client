"use client";
import { useParams } from "next/navigation";
import { useApi } from "@/lib/useApi";
import StatCards from "@/components/StatCards";
import StatusBadge from "@/components/StatusBadge";
import { TableSkeleton } from "@/components/Skeletons";

type Data = {
  batch: { title: string };
  orders: { _id: string; buyerName: string; buyerPhone: string; deliveryDistrict: string; deliveryAddress: string; quantityKg: number; totalAmount: number; status: string; paymentStatus: string }[];
  summary: { totalOrders: number; kgSold: number; kgLeft: number; revenue: number };
};

export default function BatchOrders() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useApi<Data>(`/api/batches/${id}/orders`);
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
            <thead><tr><th>Buyer</th><th>Phone</th><th>District</th><th>Address</th><th>Kg</th><th>Amount</th><th>Order</th><th>Payment</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>{o.buyerName}</td><td>{o.buyerPhone}</td><td>{o.deliveryDistrict}</td><td>{o.deliveryAddress}</td>
                  <td>{o.quantityKg}</td><td>৳{o.totalAmount}</td>
                  <td><StatusBadge value={o.status} /></td><td><StatusBadge value={o.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}