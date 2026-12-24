"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronLeft,
  CreditCard,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  PlusCircle,
  ShoppingBag,
  Sprout,
  User,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Logo from "./Logo";

type NavItem = { href: string; label: string; icon: React.ComponentType<{ size?: number; className?: string }> };

const menus: Record<string, NavItem[]> = {
  user: [
    { href: "/dashboard/user", label: "Overview", icon: Home },
    { href: "/dashboard/user/orders", label: "My orders", icon: ShoppingBag },
    { href: "/dashboard/user/payments", label: "Payment history", icon: CreditCard },
  ],
  operator: [
    { href: "/dashboard/operator", label: "Overview", icon: Home },
    { href: "/dashboard/operator/add-batch", label: "Add a batch", icon: PlusCircle },
    { href: "/dashboard/operator/my-batches", label: "My batches", icon: Package },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutGrid },
    { href: "/dashboard/admin/crops", label: "Crops", icon: Sprout },
    { href: "/dashboard/admin/users", label: "Users", icon: Users },
    { href: "/dashboard/admin/orders", label: "Orders", icon: ShoppingBag },
    { href: "/dashboard/admin/batches", label: "All batches", icon: Package },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: CreditCard },
  ],
};

export default function Sidebar({ role }: { role: string }) {
  const path = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const items: NavItem[] = [
    ...(menus[role] ?? []),
    { href: "/dashboard/profile", label: "Profile", icon: User },
  ];

  async function logout() {
    const { error } = await authClient.signOut();
    if (error) return toast.error("Logout failed. Try again.");
    toast.success("Logged out");
    router.push("/");
  }

  const content = (
    <div className="flex h-full flex-col bg-sidebar text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <Logo light />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="btn btn-ghost btn-sm btn-circle text-white/80 hover:bg-white/10 md:hidden"
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="grid flex-1 content-start gap-1 px-3 py-5">
        {items.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-white/12 text-white"
                  : "text-white/70 hover:bg-white/8 hover:text-white"
              }`}
            >
              {active && <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-accent" aria-hidden />}
              <Icon size={18} className={active ? "text-accent" : "text-white/65"} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="grid gap-1 border-t border-white/10 px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft size={18} /> Back to site
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="btn btn-ghost btn-sm fixed left-3 top-3 z-30 md:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Desktop full-height sidebar */}
      <aside className="hidden w-64 shrink-0 md:sticky md:top-0 md:block md:h-screen">
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-64 max-w-[80vw] shadow-xl">{content}</div>
          <button
            type="button"
            aria-label="Close overlay"
            className="flex-1 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}
    </>
  );
}
