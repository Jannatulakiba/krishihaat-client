"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { CalendarDays, MapPin, Store } from "lucide-react";
import type { Batch } from "@/lib/types";
import { formatDate } from "@/lib/batches";

export default function BatchCard({ batch, index = 0 }: { batch: Batch; index?: number }) {
  const soldOut = batch.availableKg <= 0;
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="surface-card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-md"
    >
      <div className="relative overflow-hidden bg-base-200">
        <img
          src={batch.image}
          alt={batch.title}
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
        <span className="badge badge-sm absolute left-3 top-3 border border-base-300 bg-surface/95 font-medium text-base-content shadow-sm">
          {batch.cropName}
        </span>
        {soldOut ? (
          <span className="badge badge-error badge-sm absolute right-3 top-3 font-semibold shadow-sm">Sold Out</span>
        ) : (
          <span className="badge badge-primary badge-sm absolute right-3 top-3 font-medium shadow-sm">{batch.availableKg} kg left</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <h3 className="line-clamp-2 min-h-14 text-lg font-semibold leading-snug">{batch.title}</h3>
        <div className="grid gap-1.5 text-sm text-muted">
          <p className="flex items-center gap-1.5 truncate"><MapPin size={15} className="shrink-0 text-primary" aria-hidden /> {batch.district}</p>
          <p className="flex items-center gap-1.5 truncate"><Store size={15} className="shrink-0 text-primary" aria-hidden /> {batch.farmName}</p>
          <p className="flex items-center gap-1.5"><CalendarDays size={15} className="shrink-0 text-primary" aria-hidden /> Harvest: {formatDate(batch.harvestDate)}</p>
        </div>
        <div className="mt-auto flex items-baseline justify-between border-t border-base-300 pt-3">
          <span className="font-display text-2xl font-bold text-primary">৳{batch.pricePerKg}<span className="text-sm font-normal text-muted">/kg</span></span>
          <span className="text-xs text-muted">Min {batch.minOrderKg} kg</span>
        </div>
        <Link href={`/batches/${batch._id}`} className={`btn btn-sm mt-1 w-full font-semibold ${soldOut ? "btn-outline border-base-300" : "btn-accent"}`}>
          {soldOut ? "View Details" : "View & Pre-order"}
        </Link>
      </div>
    </motion.article>
  );
}
