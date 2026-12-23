import Hero from "@/components/Hero";
import BatchCard from "@/components/BatchCard";
import { getBatches } from "@/lib/batches";

export const dynamic = "force-dynamic";

const steps = [
  ["Choose a Harvest", "Pick a batch from a verified farmer group."],
  ["Pre-order in kg", "Say how many kilos you want."],
  ["Pay Securely", "Pay online through SSLCommerz."],
  ["Get It Delivered", "It reaches you after harvest."],
];
const reasons = [
  ["Fewer middlemen", "Your money goes to the farmer group."],
  ["Traceable produce", "See the farm and district before you pay."],
  ["Picked for you", "Orders are collected before harvest day."],
];

export default async function Home() {
  const { batches } = await getBatches("available=true&limit=6").catch(() => ({ batches: [] }));
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-3xl font-bold">Open harvest batches</h2>
        {batches.length === 0 ? <p>No harvest is open right now. Please check back soon.</p> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{batches.map((b) => <BatchCard key={b._id} batch={b} />)}</div>
        )}
      </section>
      <section className="bg-base-200">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="mb-6 text-3xl font-bold">How KrishiHaat works</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title}><span className="text-3xl font-bold text-primary">{i + 1}</span><h3 className="text-xl font-semibold">{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-3xl font-bold">Why buy from farmers</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map(([title, text]) => (
            <div key={title} className="border-l-4 border-secondary pl-4"><h3 className="text-xl font-semibold">{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}