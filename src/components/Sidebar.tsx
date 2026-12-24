"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

const menus: Record<string, [string, string][]> = {
    user: [["/dashboard/user", "Overview"], ["/dashboard/user/orders", "My Orders"], ["/dashboard/user/payments", "Payment History"]],
  operator: [["/dashboard/operator", "Overview"], ["/dashboard/operator/add-batch", "Add a Batch"], ["/dashboard/operator/my-batches", "My Batches"]],
   admin: [["/dashboard/admin", "Overview"], ["/dashboard/admin/crops", "Crops"], ["/dashboard/admin/users", "Users"], ["/dashboard/admin/orders", "Orders"], ["/dashboard/admin/batches", "All Batches"], ["/dashboard/admin/transactions", "Transactions"]],
};

export default function Sidebar({ role }: { role: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(true);
  return (
    <aside className="border-base-300 p-3 md:border-r">
      <button onClick={() => setOpen(!open)} className="btn btn-ghost btn-sm" aria-label="Toggle sidebar" aria-expanded={open}><Menu /></button>
      {open && (
        <nav className="mt-2 grid gap-1 md:w-48">
                    {[...(menus[role] ?? []), ["/dashboard/profile", "Profile"]].map(([href, label]) => (
            <Link key={href} href={href} className={`btn btn-sm justify-start ${path === href ? "btn-primary" : "btn-ghost"}`}>{label}</Link>
          ))}
        </nav>
      )}
    </aside>
  );
}