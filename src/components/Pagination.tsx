"use client";
export default function Pagination({ page, totalPages, onPage }: { page: number; totalPages: number; onPage: (p: number) => void }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="flex flex-wrap justify-center gap-2">
      {page > 1 && <button className="btn btn-outline btn-sm" onClick={() => onPage(page - 1)}>Previous</button>}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button key={p} className={`btn btn-sm ${p === page ? "btn-primary" : "btn-outline"}`}
          aria-current={p === page ? "page" : undefined} onClick={() => onPage(p)}>{p}</button>
      ))}
      {page < totalPages && <button className="btn btn-outline btn-sm" onClick={() => onPage(page + 1)}>Next</button>}
    </nav>
  );
}
