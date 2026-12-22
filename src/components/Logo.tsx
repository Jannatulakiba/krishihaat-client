import Link from "next/link";
import { Leaf } from "lucide-react";
export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold">
      <Leaf className="text-primary" aria-hidden /> KrishiHaat
    </Link>
  );
}
