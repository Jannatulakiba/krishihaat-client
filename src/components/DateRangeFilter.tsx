"use client";

export type DateRange = "30d" | "6m" | "all";

const options: [DateRange, string][] = [
  ["30d", "30 days"],
  ["6m", "6 months"],
  ["all", "All time"],
];

export default function DateRangeFilter({
  value,
  onChange,
}: {
  value: DateRange;
  onChange: (next: DateRange) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Date range"
      className="flex w-fit items-center gap-1 rounded-full border border-base-300 bg-surface p-1 shadow-xs"
    >
      {options.map(([key, label]) => {
        const active = value === key;
        return (
          <button
            key={key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(key)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              active
                ? "bg-primary text-primary-content shadow-xs"
                : "text-base-content/80 hover:bg-base-200 hover:text-base-content"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
