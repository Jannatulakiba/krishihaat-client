// Shared loading skeletons so every data view has the same farm-theme shimmer.

export function BatchGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-box border border-base-300 bg-base-100">
          <div className="skeleton aspect-[4/3] w-full rounded-none" />
          <div className="grid gap-2 p-4">
            <div className="skeleton h-5 w-3/4" />
            <div className="skeleton h-4 w-1/2" />
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton mt-2 h-9 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="grid gap-3" aria-hidden>
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="flex items-center gap-3 rounded-box border border-base-300 p-3">
          <div className="skeleton h-10 w-10 shrink-0" />
          {Array.from({ length: cols - 1 }, (_, c) => (
            <div key={c} className={`skeleton h-4 ${c === 0 ? "w-1/4" : "flex-1"}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function StatCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="rounded-box border border-base-300 p-4">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton mt-3 h-8 w-20" />
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12" aria-hidden>
      <div className="skeleton h-9 w-64" />
      <BatchGridSkeleton count={6} />
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="grid gap-6" aria-hidden>
      <div className="skeleton h-9 w-48" />
      <StatCardsSkeleton />
      <TableSkeleton rows={4} cols={5} />
    </div>
  );
}
