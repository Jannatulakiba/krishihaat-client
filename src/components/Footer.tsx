import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div><Logo /><p className="mt-3">From the field to your door.</p></div>
        <div className="grid content-start gap-2">
          <h3 className="font-semibold">Quick links</h3>
          <Link href="/batches">Harvest Batches</Link><Link href="/about">About</Link><Link href="/register">Sell Your Harvest</Link>
        </div>
        <div className="grid content-start gap-2">
          <h3 className="font-semibold">Crop categories</h3>
          {CATEGORIES.map((c) => <Link key={c} href={`/batches?category=${encodeURIComponent(c)}`}>{c}</Link>)}
        </div>
        <div className="grid content-start gap-2">
          <h3 className="font-semibold">Contact</h3>
          <p>hello@krishihaat.com</p><p>+880 1700-000000</p><p>Dhaka, Bangladesh</p>
          <div className="flex gap-4"><a href="https://facebook.com">Facebook</a><a href="https://x.com" aria-label="X">𝕏</a></div>
        </div>
      </div>
      <p className="pb-6 text-center text-sm">© {new Date().getFullYear()} KrishiHaat</p>
    </footer>
  );
}
