import Link from "next/link";

const sections = [
  ["For buyers", ["Browse open harvest batches.", "Pre-order the kilos you want and pay through SSLCommerz.", "Track your order until it is delivered."]],
  ["For farmer groups", ["Register and wait for the admin to verify you.", "Post a batch before picking day.", "Dispatch and deliver to your buyers."]],
] as const;

export default function About() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">How KrishiHaat works</h1>
      <p className="mt-4 text-lg">Mangoes, lychees, rice, honey and fish often pass through several middlemen. KrishiHaat lets you order from the farmer group before the harvest.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {sections.map(([title, steps]) => (
          <div key={title} className="rounded-box bg-base-200 p-5">
            <h2 className="text-xl font-semibold">{title}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
        ))}
      </div>
      <p className="mt-6">If a harvest fails, the batch is cancelled and paid orders are marked for refund.</p>
      <Link href="/batches" className="btn btn-primary mt-6">Browse Harvests</Link>
    </section>
  );
}