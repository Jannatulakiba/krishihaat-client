import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Logo from "@/components/Logo";

// Server-side check, so reloading a private route keeps a logged-in user there
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-base-300 p-4">
        <Logo /><span>{session.user.name} ({session.user.role})</span>
      </header>
      <main className="p-4">{children}</main>
    </div>
  );
}
