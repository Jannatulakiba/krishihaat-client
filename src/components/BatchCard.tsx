"use client";
import Link from "next/link";
import { motion } from "motion/react";
import type { Batch } from "@/lib/types";
import { formatDate } from "@/lib/batches";

export default function BatchCard({ batch, index = 0 }: { batch: Batch; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-100"
    >
      <img src={batch.image} alt={batch.title} className="aspect-[4/3] w-full object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-14 text-lg font-semibold">{batch.title}</h3>
        <p>{batch.cropName}, {batch.district}</p>
        <p className="truncate">{batch.farmName}</p>
        <p>Harvest: {formatDate(batch.harvestDate)}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-primary">৳{batch.pricePerKg}/kg</span>
          {batch.availableKg > 0 ? <span>{batch.availableKg} kg left</span> : <span className="badge badge-error">Sold Out</span>}
        </div>
        <Link href={`/batches/${batch._id}`} className="btn btn-primary">View Details</Link>
      </div>
    </motion.article>
  );
}