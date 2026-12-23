import { requireRole } from "@/lib/guard";
export default async function UserLayout({ children }: { children: React.ReactNode }) {
  await requireRole("user");
  return children;
}