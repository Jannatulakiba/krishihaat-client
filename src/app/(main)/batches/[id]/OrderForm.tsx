"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import type { Batch } from "@/lib/types";
import Field from "@/components/Field";

export default function OrderForm({ batch, closed }: { batch: Batch; closed: string }) {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(String(batch.minOrderKg));
  const [busy, setBusy] = useState(false);
  const user = data?.user;

  const n = Number(qty);
  const valid = Number.isInteger(n) && n >= batch.minOrderKg && n <= batch.availableKg;
  const reason = closed || (user && user.role !== "user" ? "Only buyers can place orders." : "");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!valid) return;
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      const { url } = await api<{ url: string }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({ batchId: batch._id, quantityKg: n, phone: f.phone, district: f.district, address: f.address }),
      });
      toast.success("Opening the payment page");
      window.location.assign(url);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not place the order");
      setBusy(false);
    }
  }

  if (!open || !user || reason) {
    return (
      <div className="grid gap-2">
        <button className="btn btn-accent font-semibold" disabled={isPending || !!reason}
          onClick={() => (user ? setOpen(true) : router.push(`/login?next=/batches/${batch._id}`))}>
          Pre-order Now
        </button>
        {reason && <p className="text-sm text-muted">{reason}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="surface-card grid gap-3 p-4">
      <Field label="Name" value={user.name} readOnly />
      <Field label="Email" value={user.email} readOnly />
      <Field label="Phone" name="phone" type="tel" defaultValue={user.phone ?? ""} required />
      <label className="grid gap-1">
        <span className="font-medium">Delivery district</span>
        <select name="district" className="select w-full" defaultValue={user.district ?? "Dhaka"}>
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      <Field label="Delivery address" name="address" defaultValue={user.address ?? ""} required />
      <Field label="Quantity (kg)" type="number" value={qty} onChange={(e) => setQty(e.target.value)}
        error={valid ? undefined : `Enter a whole number from ${batch.minOrderKg} to ${batch.availableKg}`} />
      {valid && (
        <p className="rounded-field bg-base-200 p-3">
          {n} kg × ৳{batch.pricePerKg} + ৳{batch.deliveryCharge} delivery = <strong>৳{n * batch.pricePerKg + batch.deliveryCharge}</strong>
        </p>
      )}
      <button className="btn btn-accent font-semibold" disabled={busy || !valid}>{busy ? "Please wait" : "Proceed to Payment"}</button>
    </form>
  );
}