"use client";
import Link from "next/link";
import { motion } from "motion/react";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } } };

export default function Hero() {
  return (
    <motion.div initial="hidden" animate="show" variants={container} className="mx-auto max-w-6xl px-4 py-16">
      <motion.h1 variants={item} className="max-w-3xl text-4xl font-bold sm:text-6xl">Pre-order this season’s harvest, straight from the farmer</motion.h1>
      <motion.p variants={item} className="mt-5 max-w-lg text-lg">Book your kilos before picking day. Verified farmer groups send them to your door after harvest.</motion.p>
      <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
        <Link href="/batches" className="btn btn-primary">Browse Harvests</Link>
        <Link href="/register" className="btn btn-secondary">Sell Your Harvest</Link>
      </motion.div>
    </motion.div>
  );
}