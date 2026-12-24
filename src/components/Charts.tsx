"use client";
import { Bar, BarChart, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Chart palette derived from the KrishiHaat theme variables
const PALETTE = [
  "var(--color-primary)",
  "var(--color-accent)",
  "var(--color-info)",
  "var(--color-error)",
  "var(--color-success)",
  "var(--color-muted)",
  "var(--color-base-300)",
];

export const money = (v: number) => `৳${v.toLocaleString()}`;
const label = (s: string) => s.replace("_", " ");

type Row = { name: string; value: number };

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-box border border-base-300 bg-surface p-4 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {children}
    </div>
  );
}

function Empty() {
  return <p className="py-10 text-center text-sm text-muted">No data yet.</p>;
}

export function DonutChart({ title, rows, format = String }: { title: string; rows: Row[]; format?: (v: number) => string }) {
  return (
    <ChartCard title={title}>
      {rows.length === 0 ? <Empty /> : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={rows} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" paddingAngle={2}>
                {rows.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
              </Pie>
              <Tooltip formatter={(value) => format(Number(value))} />
              <Legend formatter={(value) => label(String(value))} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  );
}

export function BarList({ title, rows, format = String }: { title: string; rows: Row[]; format?: (v: number) => string }) {
  return (
    <ChartCard title={title}>
      {rows.length === 0 ? <Empty /> : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} layout="vertical" margin={{ left: 4, right: 16, top: 4, bottom: 4 }}>
              <XAxis type="number" tick={{ fontSize: 12 }} allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 12 }} tickFormatter={(v) => label(String(v))} />
              <Tooltip formatter={(value) => format(Number(value))} cursor={{ fill: "color-mix(in srgb, var(--color-primary) 8%, transparent)" }} />
              <Bar dataKey="value" fill="var(--color-primary)" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </ChartCard>
  );
}
