"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { CATEGORIES } from "@/lib/constants";
import Logo from "./Logo";
import StatusBadge from "./StatusBadge";

const links = [["/", "Home"], ["/batches", "Harvest Batches"], ["/assistant", "AI Assistant"], ["/about", "About"]];

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data, isPending } = authClient.useSession();
  const user = data?.user;

  async function logout() {
    const { error } = await authClient.signOut();
    if (error) return toast.error("Logout failed. Try again.");
    toast.success("Logged out");
    router.push("/");
  }

  const items = links.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)}
      className={`font-medium ${path === href ? "text-primary underline underline-offset-8" : ""}`}>{label}</Link>
  ));

  const categoryLinks = CATEGORIES.map((c) => (
    <Link key={c} href={`/batches?category=${encodeURIComponent(c)}`}
      className="btn btn-ghost btn-sm justify-start">{c}</Link>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">
          {items}
          <div className="dropdown">
            <button type="button" className="btn btn-ghost btn-sm gap-1 font-medium" aria-haspopup="menu">
              Categories <ChevronDown size={14} aria-hidden />
            </button>
            <div tabIndex={0} className="dropdown-content z-50 mt-2 grid w-52 gap-1 rounded-box border border-base-300 bg-base-100 p-3 shadow-lg">
              {categoryLinks}
              <Link href="/batches" className="btn btn-ghost btn-sm justify-start font-semibold text-primary">All batches</Link>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isPending ? <span className="loading loading-spinner loading-sm" /> : user ? (
            <div className="dropdown dropdown-end">
              <button type="button" className="btn btn-circle btn-ghost avatar" aria-label="Account menu">
                {user.image
                  ? <img src={user.image} alt="" className="h-10 w-10 rounded-full object-cover" />
                  : <span className="grid h-10 w-10 place-content-center rounded-full bg-base-200 text-lg font-bold text-primary">{user.name[0]}</span>}
              </button>
              <div tabIndex={0} className="dropdown-content z-50 mt-2 grid w-56 gap-2 rounded-box border border-base-300 bg-base-100 p-4 shadow-lg">
                <p className="truncate font-semibold">{user.name}</p>
                <StatusBadge value={user.role} />
                <Link href={`/dashboard/${user.role}`} className="btn btn-sm btn-ghost justify-start">Dashboard</Link>
                <button type="button" onClick={logout} className="btn btn-sm btn-outline">Logout</button>
              </div>
            </div>
          ) : (
            <><Link href="/login" className="btn btn-sm btn-ghost">Login</Link>
              <Link href="/register" className="btn btn-sm btn-accent font-semibold">Register</Link></>
          )}
          <button type="button" className="btn btn-sm btn-ghost md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="grid gap-4 border-t border-base-300 p-4 md:hidden">
          {items}
          <div className="grid gap-2 border-t border-base-300 pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60">Categories</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <Link key={c} href={`/batches?category=${encodeURIComponent(c)}`} onClick={() => setOpen(false)} className="btn btn-xs btn-outline">{c}</Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
