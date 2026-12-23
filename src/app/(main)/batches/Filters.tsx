"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, DISTRICTS } from "@/lib/constants";

export default function Filters() {
  const router = useRouter();
  const params = useSearchParams();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = new URLSearchParams();
    new FormData(e.currentTarget).forEach((v, k) => { if (v) next.set(k, String(v)); });
    router.push(`/batches?${next}`); // no page param, so results start at page 1
  }

  return (
    <form key={params.toString()} onSubmit={onSubmit} className="mb-8 grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
      <input name="search" defaultValue={params.get("search") ?? ""} placeholder="Search title or crop" aria-label="Search" className="input w-full" />
      <select name="category" defaultValue={params.get("category") ?? ""} aria-label="Category" className="select w-full">
        <option value="">All categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select name="district" defaultValue={params.get("district") ?? ""} aria-label="District" className="select w-full">
        <option value="">All districts</option>
        {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select name="sort" defaultValue={params.get("sort") ?? ""} aria-label="Sort" className="select w-full">
        <option value="">Newest</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="harvest-asc">Harvest Date: Soonest</option>
      </select>
      <button className="btn btn-primary">Search</button>
    </form>
  );
}