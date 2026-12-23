import { notFound } from "next/navigation";
import { formatDate, getBatch } from "@/lib/batches";
import OrderForm from "./OrderForm";

export default async function BatchDetails({ params }: { params: Promise<{ id: string }> }) {
  const batch = await getBatch((await params).id);
  if (!batch) notFound();

  const closed =
    batch.status !== "open" ? "This batch is no longer taking orders."
    : batch.availableKg <= 0 ? "Sold out."
    : batch.availableKg < batch.minOrderKg ? "The remaining quantity is below the minimum order."
    : new Date(batch.harvestDate) <= new Date() ? "The harvest date has passed." : "";

  const facts = [
    ["Crop", `${batch.cropName} (${batch.category})`], ["District", batch.district],
    ["Harvest date", formatDate(batch.harvestDate)], ["Price", `৳${batch.pricePerKg}/kg`],
    ["Minimum order", `${batch.minOrderKg} kg`], ["Delivery charge", `৳${batch.deliveryCharge}`],
  ];

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-2">
      <img src={batch.image} alt={batch.title} className="aspect-[4/3] w-full rounded-box object-cover" />
      <div className="grid content-start gap-4">
        <h1 className="text-3xl font-bold">{batch.title}</h1>
        <p>{batch.description}</p>
        <dl className="grid grid-cols-2 gap-3">
          {facts.map(([k, v]) => <div key={k}><dt className="text-sm opacity-70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        <div>
          <p>{batch.availableKg} of {batch.totalKg} kg available</p>
          <progress className="progress progress-primary w-full" value={batch.availableKg} max={batch.totalKg} />
        </div>
        <div className="rounded-box bg-base-200 p-4">
          <h2 className="text-xl font-semibold">{batch.farmName}</h2>
          <p>{batch.operatorName}, {batch.district}</p>
        </div>
        <OrderForm batch={batch} closed={closed} />
      </div>
    </section>
  );
}