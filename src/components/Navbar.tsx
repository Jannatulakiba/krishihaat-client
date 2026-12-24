"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Logo from "./Logo";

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

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />
        <div className="hidden gap-8 md:flex">{items}</div>
        <div className="flex items-center gap-2">
          {isPending ? <span className="loading loading-spinner" /> : user ? (
            <div className="dropdown dropdown-end">
              <button className="btn btn-circle btn-ghost avatar" aria-label="Account menu">
                {user.image
                  ? <img src={user.image} alt="" className="h-10 w-10 rounded-full object-cover" />
                  : <span className="text-lg font-bold">{user.name[0]}</span>}
              </button>
              <div tabIndex={0} className="dropdown-content mt-2 grid w-52 gap-2 rounded-box border border-base-300 bg-base-100 p-4">
                <p className="font-semibold">{user.name}</p>
                <span className="badge badge-secondary capitalize">{user.role}</span>
                <Link href={`/dashboard/${user.role}`} className="btn btn-sm btn-ghost">Dashboard</Link>
                <button onClick={logout} className="btn btn-sm btn-outline">Logout</button>
              </div>
            </div>
          ) : (
            <><Link href="/login" className="btn btn-sm btn-ghost">Login</Link>
              <Link href="/register" className="btn btn-sm btn-primary">Register</Link></>
          )}
          <button className="btn btn-sm btn-ghost md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && <div className="grid gap-4 border-t border-base-300 p-4 md:hidden">{items}</div>}
    </header>
  );
}
