"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const seasons = [
  { crop: "Lychee", months: "May – June" },
  { crop: "Himsagar Mango", months: "May – July" },
  { crop: "Chinigura Rice", months: "November – December" },
  { crop: "Sundarbans Honey", months: "April – June" },
];

export default function Home() {
  const reduce = useReducedMotion();
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[3fr_2fr] md:items-center">
      <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold sm:text-6xl">Pre-order this season’s harvest, straight from the farmer</h1>
        <p className="mt-5 max-w-lg text-lg">Book your kilos before picking day. Verified farmer groups send them to your door after harvest.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/batches" className="btn btn-primary">Browse Harvests</Link>
          <Link href="/register" className="btn btn-secondary">Sell Your Harvest</Link>
        </div>
      </motion.div>
      <div className="rounded-box border-2 border-dashed border-primary/40 bg-base-200 p-6">
        <h2 className="text-2xl font-semibold">Harvest calendar</h2>
        <ul className="mt-4 divide-y divide-base-300">
          {seasons.map((s) => (
            <li key={s.crop} className="flex justify-between gap-4 py-3">
              <span className="font-semibold">{s.crop}</span><span>{s.months}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
