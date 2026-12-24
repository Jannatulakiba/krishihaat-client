import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { PanelLeft } from "lucide-react";
import { auth } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";
import StatusBadge from "@/components/StatusBadge";

function getInitials(name?: string | null) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("") || "U";
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const { name, email, image, role } = session.user;

  return (
    <div className="flex min-h-screen bg-base-100">
      <Sidebar role={role ?? "user"} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-base-300 bg-surface px-4 pl-14 md:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary">
            <PanelLeft size={16} aria-hidden />
            <span>Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold leading-tight text-base-content">{name}</p>
              <p className="text-xs leading-tight text-muted">{email}</p>
            </div>
            <StatusBadge value={role ?? "user"} />
            {image ? (
              <img src={image} alt="" className="h-9 w-9 rounded-full border border-base-300 object-cover" />
            ) : (
              <span className="grid h-9 w-9 place-content-center rounded-full bg-primary text-xs font-bold text-primary-content">
                {getInitials(name)}
              </span>
            )}
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
