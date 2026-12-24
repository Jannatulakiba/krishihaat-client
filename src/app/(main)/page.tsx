import Link from "next/link";
import { ArrowRight, Handshake, MapPinned, Sprout } from "lucide-react";
import Hero from "@/components/Hero";
import BatchCard from "@/components/BatchCard";
import { FadeUp, StaggerItem, StaggerList } from "@/components/ScrollReveal";
import { getBatches } from "@/lib/batches";

export const dynamic = "force-dynamic";

const steps = [
  ["Choose a Harvest", "Pick a batch from a verified farmer group."],
  ["Pre-order in kg", "Choose how many kilos you want before harvest day."],
  ["Pay Securely", "Complete payment online through SSLCommerz."],
  ["Get It Delivered", "Your fresh share ships right after picking."],
];
const reasons = [
  { icon: Handshake, title: "Fewer middlemen", text: "More of your money reaches the farmer cooperative directly." },
  { icon: MapPinned, title: "Traceable produce", text: "See the exact farm, district and harvest date before you pay." },
  { icon: Sprout, title: "Picked for you", text: "Pre-orders tell farmers the demand before the first pick." },
];

export default async function Home() {
  const { batches } = await getBatches("available=true&limit=6").catch(() => ({ batches: [] }));
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <FadeUp className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">Open harvest batches</h2>
            <p className="mt-1 text-sm text-base-content/70">Fresh upcoming harvests currently accepting pre-orders.</p>
          </div>
          <Link href="/batches" className="btn btn-ghost btn-sm gap-1 text-primary">
            View all batches <ArrowRight size={15} aria-hidden />
          </Link>
        </FadeUp>
        {batches.length === 0 ? (
          <FadeUp className="surface-card p-10 text-center">
            <p className="text-base-content/75">No harvest is open right now. Please check back soon.</p>
          </FadeUp>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((b, i) => <BatchCard key={b._id} batch={b} index={i} />)}
          </div>
        )}
      </section>
      <section className="border-y border-base-300/70 bg-base-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <FadeUp>
            <h2 className="section-title mb-7">How KrishiHaat works</h2>
          </FadeUp>
          <StaggerList as="ol" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <StaggerItem key={title} as="li" className="surface-card grid content-start gap-2 p-5">
                <span className="grid h-9 w-9 place-content-center rounded-full bg-primary text-sm font-bold text-primary-content">{i + 1}</span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-base-content/75">{text}</p>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <FadeUp>
          <h2 className="section-title mb-7">Why buy from farmers</h2>
        </FadeUp>
        <StaggerList className="grid gap-6 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title} className="surface-card grid content-start gap-3 border-l-4 border-l-secondary p-6">
              <span className="grid h-10 w-10 place-content-center rounded-xl bg-base-200 text-primary">
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-base-content/75">{text}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>
    </>
  );
}
