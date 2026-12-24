import Link from "next/link";
import BatchCard from "@/components/BatchCard";
import { getBatches } from "@/lib/batches";
import Filters from "./Filters";

export default async function BatchesPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const query = new URLSearchParams();
  for (const k of ["search", "category", "district", "sort", "page", "minPrice", "maxPrice"]) if (sp[k]) query.set(k, String(sp[k]));
  query.set("limit", "9");
  const { batches, page, totalPages } = await getBatches(query.toString());

  const href = (p: number) => {
    const q = new URLSearchParams(query);
    q.delete("limit");
    q.set("page", String(p));
    return `/batches?${q}`;
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="page-title mb-6">Harvest batches</h1>
      <Filters />
      {batches.length === 0 ? (
        <div className="grid justify-items-center gap-3 py-16 text-center">
          <p>No batch matches your search.</p>
          <Link href="/batches" className="btn btn-outline">Clear filters</Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{batches.map((b, i) => <BatchCard key={b._id} batch={b} index={i} />)}</div>
      )}
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
          {page > 1 && <Link href={href(page - 1)} className="btn btn-outline">Previous</Link>}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link key={p} href={href(p)} aria-current={p === page ? "page" : undefined} className={`btn ${p === page ? "btn-primary" : "btn-outline"}`}>{p}</Link>
          ))}
          {page < totalPages && <Link href={href(page + 1)} className="btn btn-outline">Next</Link>}
        </nav>
      )}
    </section>
  );
}