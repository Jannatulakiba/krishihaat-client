import Link from "next/link";
import FarmIllustration from "@/components/FarmIllustration";

export default function NotFound() {
  return (
    <div className="grid min-h-screen content-center justify-items-center gap-5 px-4 py-12 text-center">
      <FarmIllustration />
      <div className="grid justify-items-center gap-2">
        <h1 className="page-title">This field is empty</h1>
        <p>We could not find the page you asked for.</p>
      </div>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}
