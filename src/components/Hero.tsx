"use client";
import Link from "next/link";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="max-w-3xl text-4xl font-bold sm:text-6xl">Pre-order this season’s harvest, straight from the farmer</h1>
      <p className="mt-5 max-w-lg text-lg">Book your kilos before picking day. Verified farmer groups send them to your door after harvest.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/batches" className="btn btn-primary">Browse Harvests</Link>
        <Link href="/register" className="btn btn-secondary">Sell Your Harvest</Link>
      </div>
    </motion.div>
  );
}