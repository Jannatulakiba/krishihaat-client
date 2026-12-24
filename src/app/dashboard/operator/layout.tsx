import { requireRole } from "@/lib/guard";
export default async function OperatorLayout({ children }: { children: React.ReactNode }) {
  await requireRole("operator");
  return children;
}