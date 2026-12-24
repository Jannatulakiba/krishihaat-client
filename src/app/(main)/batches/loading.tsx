import { BatchGridSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12" aria-hidden>
      <div className="skeleton h-9 w-64" />
      <BatchGridSkeleton count={9} />
    </div>
  );
}
