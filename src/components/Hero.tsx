"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Sprout, Truck } from "lucide-react";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } } };

const highlights = [
  { icon: ShieldCheck, label: "Verified groups", detail: "Admin-checked farmer cooperatives" },
  { icon: Sprout, label: "Harvested to order", detail: "Freshly picked after booking closes" },
  { icon: Truck, label: "Tracked delivery", detail: "Open → Dispatched → Delivered updates" },
];

export default function Hero() {
  return (
    <section className="hero-surface border-b border-base-300/70">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
        <motion.div initial="hidden" animate="show" variants={container} className="grid gap-5">
          <motion.span variants={item} className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-sm font-medium text-primary">
            <Sprout size={15} aria-hidden />
            Direct from Bangladeshi farmers
          </motion.span>
          <motion.h1 variants={item} className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Pre-order this season’s harvest, straight from the farm
          </motion.h1>
          <motion.p variants={item} className="max-w-xl text-base leading-relaxed text-base-content/75 sm:text-lg">
            Reserve your kilos before picking day. Pay securely with SSLCommerz, cut out middlemen, and receive traceable produce straight from verified farmer groups.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap gap-3 pt-1">
            <Link href="/batches" className="btn btn-primary gap-2 px-6">
              Browse Harvests <ArrowRight size={17} aria-hidden />
            </Link>
            <Link href="/register" className="btn btn-outline border-primary/40 text-primary hover:border-primary hover:bg-primary hover:text-primary-content">
              Sell Your Harvest
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="surface-card grid gap-4 p-6"
        >
          <div className="flex items-center justify-between border-b border-base-300/80 pb-3">
            <p className="font-display text-lg font-bold text-primary">Why KrishiHaat</p>
            <span className="badge badge-secondary badge-sm font-semibold">BDT · SSLCommerz</span>
          </div>
          <ul className="grid gap-4">
            {highlights.map(({ icon: Icon, label, detail }) => (
              <li key={label} className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-content-center rounded-xl bg-base-200 text-primary">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <p className="font-semibold leading-snug">{label}</p>
                  <p className="text-sm text-base-content/70">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
