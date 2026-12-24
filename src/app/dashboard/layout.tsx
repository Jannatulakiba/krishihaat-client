import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import Logo from "@/components/Logo";
import Sidebar from "@/components/Sidebar";
import StatusBadge from "@/components/StatusBadge";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const { name, image, role } = session.user;
  return (
    <div className="min-h-screen">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 p-4">
        <Logo />
        <div className="flex items-center gap-3">
          <Link href="/" className="link">Home</Link>
          {image && <img src={image} alt="" className="h-9 w-9 rounded-full object-cover" />}
          <span>{name}</span><StatusBadge value={role ?? "user"} />
        </div>
      </header>
      <div className="flex flex-col md:flex-row">
        <Sidebar role={role ?? "user"} />
        <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}