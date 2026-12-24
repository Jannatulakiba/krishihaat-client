"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import Field from "@/components/Field";
import type { Batch } from "@/lib/types";

const numbers = [["totalKg", "Total kg"], ["pricePerKg", "Price per kg (BDT)"], ["minOrderKg", "Minimum order (kg)"], ["deliveryCharge", "Delivery charge (BDT)"]];

export default function BatchForm({ batch, onSaved }: { batch?: Batch; onSaved?: () => void }) {
  const router = useRouter();
  const [crops, setCrops] = useState<{ _id: string; name: string }[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<{ items?: { _id: string; name: string }[] } | { _id: string; name: string }[]>("/api/crops?active=true&limit=100")
      .then((res) => setCrops(Array.isArray(res) ? res : res.items ?? []))
      .catch((e) => toast.error(e.message));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      const values: Record<string, unknown> = Object.fromEntries(new FormData(form));
      if (batch) {
        // an unchanged date is not sent again
        if (values.harvestDate === batch.harvestDate.slice(0, 10)) delete values.harvestDate;
        await api(`/api/batches/${batch._id}`, { method: "PATCH", body: JSON.stringify(values) });
        toast.success("Batch updated");
        onSaved?.();
      } else {
        await api("/api/batches", { method: "POST", body: JSON.stringify(values) });
        toast.success("Batch added");
        form.reset();
        router.refresh();
      }
    } catch (err) {
      toast.error((err as Error).message);
    }
    setBusy(false);
  }

  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  return (
    <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
      {!batch && (
        <label className="grid gap-1"><span className="font-medium">Crop</span>
          <select name="cropId" className="select w-full" required defaultValue="">
            <option value="" disabled>Choose a crop</option>
            {crops.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </label>
      )}
      <Field label="Title" name="title" defaultValue={batch?.title} required />
      <div className="md:col-span-2"><Field label="Description" name="description" defaultValue={batch?.description} required /></div>
      <Field label="Image URL" name="image" type="url" defaultValue={batch?.image} required />
      <label className="grid gap-1"><span className="font-medium">District</span>
        <select name="district" className="select w-full" defaultValue={batch?.district}>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}</select>
      </label>
      <Field label="Harvest date" name="harvestDate" type="date" min={batch ? undefined : tomorrow} defaultValue={batch?.harvestDate.slice(0, 10)} required />
      {numbers.map(([name, label]) => <Field key={name} label={label} name={name} type="number" min={1} defaultValue={batch?.[name as "totalKg"]} required />)}
      <div className="md:col-span-2"><button className="btn btn-primary" disabled={busy}>{busy ? "Saving" : batch ? "Save changes" : "Add batch"}</button></div>
    </form>
  );
}