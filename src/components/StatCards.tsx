export default function StatCards({ items }: { items: [string, string | number][] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-box border border-base-300 p-4"><p>{label}</p><p className="text-3xl font-bold text-primary">{value}</p></div>
      ))}
    </div>
  );
}