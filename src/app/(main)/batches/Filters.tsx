"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { CATEGORIES, DISTRICTS } from "@/lib/constants";

export default function Filters() {
  const router = useRouter();
  const params = useSearchParams();
  const hasFilters = ["search", "category", "district", "sort", "minPrice", "maxPrice"].some((k) => params.get(k));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = new URLSearchParams();
    new FormData(e.currentTarget).forEach((v, k) => {
      const value = String(v).trim();
      if (value) next.set(k, value);
    });
    const qs = next.toString();
    router.push(qs ? `/batches?${qs}` : "/batches"); // no page param, so results start at page 1
  }

  return (
    <form key={params.toString()} onSubmit={onSubmit} className="surface-card mb-8 grid gap-3 p-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[2fr_1fr_1fr_1fr_0.8fr_0.8fr_auto]">
      <input name="search" defaultValue={params.get("search") ?? ""} placeholder="Search title, crop or district" aria-label="Search" className="input input-bordered w-full bg-base-100" />
      <select name="category" defaultValue={params.get("category") ?? ""} aria-label="Category" className="select select-bordered w-full bg-base-100">
        <option value="">All categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select name="district" defaultValue={params.get("district") ?? ""} aria-label="District" className="select select-bordered w-full bg-base-100">
        <option value="">All districts</option>
        {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select name="sort" defaultValue={params.get("sort") ?? ""} aria-label="Sort" className="select select-bordered w-full bg-base-100">
        <option value="">Newest</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="harvest-asc">Harvest Date: Soonest</option>
      </select>
      <input name="minPrice" type="number" min={0} defaultValue={params.get("minPrice") ?? ""} placeholder="Min ৳/kg" aria-label="Minimum price per kg" className="input input-bordered w-full bg-base-100" />
      <input name="maxPrice" type="number" min={0} defaultValue={params.get("maxPrice") ?? ""} placeholder="Max ৳/kg" aria-label="Maximum price per kg" className="input input-bordered w-full bg-base-100" />
      <div className="flex gap-2">
        <button type="submit" className="btn btn-primary flex-1 gap-1.5 xl:flex-none">
          <Search size={16} aria-hidden /> Search
        </button>
        {hasFilters && (
          <button type="button" onClick={() => router.push("/batches")} className="btn btn-outline gap-1" aria-label="Clear filters">
            <X size={16} aria-hidden /> Clear
          </button>
        )}
      </div>
    </form>
  );
}
