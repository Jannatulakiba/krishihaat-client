import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-display text-2xl font-bold ${light ? "text-white" : "text-base-content"}`}>
      <span className={`grid h-9 w-9 shrink-0 place-content-center rounded-full ${light ? "bg-accent text-accent-content" : "bg-primary/10 text-primary"}`}>
        <Leaf size={20} aria-hidden />
      </span>
      <span className="leading-tight">
        KrishiHaat
        {light && <span className="block font-sans text-[10px] font-normal tracking-wide text-white/65">Farm to home</span>}
      </span>
    </Link>
  );
}
