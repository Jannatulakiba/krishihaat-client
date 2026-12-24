"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Sprout, Truck } from "lucide-react";

const headlineWords = "Pre-order this season’s harvest, straight from the farm".split(" ");
const ease = "easeOut" as const;

const wordsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } },
};
const wordVariant = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
};

const highlights = [
  { icon: ShieldCheck, label: "Verified groups", detail: "Admin-checked farmer cooperatives" },
  { icon: Sprout, label: "Harvested to order", detail: "Freshly picked after booking closes" },
  { icon: Truck, label: "Tracked delivery", detail: "Open → Dispatched → Delivered updates" },
];

export default function Hero() {
  return (
    <section className="hero-surface overflow-x-clip border-b border-base-300/70">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
        <div className="grid gap-5">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-sm font-medium text-primary"
          >
            <Sprout size={15} aria-hidden />
            Direct from Bangladeshi farmers
          </motion.span>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={wordsContainer}
            className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {headlineWords.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                variants={wordVariant}
                className="mr-[0.26em] inline-block last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.48, ease }}
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Reserve your kilos before picking day. Pay securely with SSLCommerz, cut out middlemen, and receive traceable produce straight from verified farmer groups.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.58, ease }}
            className="flex flex-wrap gap-3 pt-1"
          >
            <Link href="/batches" className="btn btn-accent gap-2 px-6 font-semibold">
              Browse Harvests <ArrowRight size={17} aria-hidden />
            </Link>
            <Link href="/register" className="btn btn-outline border-primary text-primary hover:border-primary hover:bg-primary hover:text-primary-content">
              Sell Your Harvest
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.48, delay: 0.3, ease }}
          className="surface-card grid gap-4 p-6"
        >
          <div className="flex items-center justify-between border-b border-base-300 pb-3">
            <p className="font-display text-lg font-bold text-primary">Why KrishiHaat</p>
            <span className="badge badge-accent badge-sm font-semibold">BDT · SSLCommerz</span>
          </div>
          <ul className="grid gap-4">
            {highlights.map(({ icon: Icon, label, detail }) => (
              <li key={label} className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-content-center rounded-xl bg-base-200 text-primary">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <p className="font-semibold leading-snug">{label}</p>
                  <p className="text-sm text-muted">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
