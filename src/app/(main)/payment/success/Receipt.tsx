"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

type Order = { batchTitle: string; quantityKg: number; totalAmount: number; tranId: string };

export default function Receipt({ tran, soldOut }: { tran: string; soldOut: boolean }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Order>(`/api/orders/by-tran/${encodeURIComponent(tran)}`).then(setOrder).catch((e) => setError(e.message));
  }, [tran]);

  if (error) return <p className="alert alert-error">{error}</p>;
  if (!order) return <span className="loading loading-dots" />;

  return (
    <div className="grid gap-4">
      {soldOut && <p className="alert alert-warning">Sold out before your payment completed. Your refund is pending.</p>}
      <dl className="grid grid-cols-2 gap-2 rounded-box border border-base-300 p-4">
        <dt>Batch</dt><dd>{order.batchTitle}</dd>
        <dt>Quantity</dt><dd>{order.quantityKg} kg</dd>
        <dt>Amount</dt><dd>৳{order.totalAmount}</dd>
        <dt>Transaction ID</dt><dd className="break-all">{order.tranId}</dd>
      </dl>
      <Link href="/dashboard/user/orders" className="btn btn-primary">My Orders</Link>
    </div>
  );
}