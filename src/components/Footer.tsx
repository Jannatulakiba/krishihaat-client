import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div><Logo /><p className="mt-3 text-sm text-muted">From the field to your door.</p></div>
        <div className="grid content-start gap-2 text-sm text-muted">
          <h3 className="font-semibold text-base-content">Quick links</h3>
          <Link href="/batches">Harvest Batches</Link><Link href="/about">About</Link><Link href="/register">Sell Your Harvest</Link>
        </div>
        <div className="grid content-start gap-2 text-sm text-muted">
          <h3 className="font-semibold text-base-content">Crop categories</h3>
          {CATEGORIES.map((c) => <Link key={c} href={`/batches?category=${encodeURIComponent(c)}`}>{c}</Link>)}
        </div>
        <div className="grid content-start gap-2 text-sm text-muted">
          <h3 className="font-semibold text-base-content">Contact</h3>
          <p>hello@krishihaat.com</p><p>+880 1700-000000</p><p>Dhaka, Bangladesh</p>
          <div className="flex gap-3 pt-1">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="KrishiHaat on Facebook"
              className="grid h-9 w-9 place-content-center rounded-full border border-base-300 bg-surface text-base-content transition hover:border-primary hover:text-primary">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
              </svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="KrishiHaat on X"
              className="grid h-9 w-9 place-content-center rounded-full border border-base-300 bg-surface text-base-content transition hover:border-primary hover:text-primary">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <p className="pb-6 text-center text-sm text-muted">© {new Date().getFullYear()} KrishiHaat</p>
    </footer>
  );
}
