"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import Field from "@/components/Field";

const numbers = [["totalKg", "Total kg"], ["pricePerKg", "Price per kg (BDT)"], ["minOrderKg", "Minimum order (kg)"], ["deliveryCharge", "Delivery charge (BDT)"]];

export default function BatchForm() {
  const router = useRouter();
  const [crops, setCrops] = useState<{ _id: string; name: string }[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<{ _id: string; name: string }[]>("/api/crops?active=true").then(setCrops).catch((e) => toast.error(e.message));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      await api("/api/batches", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      toast.success("Batch added");
      form.reset();
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
    }
    setBusy(false);
  }

  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  return (
    <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
      <label className="grid gap-1"><span className="font-medium">Crop</span>
        <select name="cropId" className="select w-full" required defaultValue="">
          <option value="" disabled>Choose a crop</option>
          {crops.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </label>
      <Field label="Title" name="title" required />
      <div className="md:col-span-2"><Field label="Description" name="description" required /></div>
      <Field label="Image URL" name="image" type="url" required />
      <label className="grid gap-1"><span className="font-medium">District</span>
        <select name="district" className="select w-full">{DISTRICTS.map((d) => <option key={d}>{d}</option>)}</select>
      </label>
      <Field label="Harvest date" name="harvestDate" type="date" min={tomorrow} required />
      {numbers.map(([name, label]) => <Field key={name} label={label} name={name} type="number" min={1} required />)}
      <div className="md:col-span-2"><button className="btn btn-primary" disabled={busy}>{busy ? "Saving" : "Add batch"}</button></div>
    </form>
  );
}