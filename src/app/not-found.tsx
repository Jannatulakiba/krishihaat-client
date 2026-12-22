import Link from "next/link";
export default function NotFound() {
  return (
    <div className="grid min-h-screen place-content-center justify-items-center gap-4 px-4 text-center">
      <p className="text-7xl" aria-hidden>🌾</p>
      <h1 className="text-3xl font-bold">This field is empty</h1>
      <p>We could not find the page you asked for.</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}
