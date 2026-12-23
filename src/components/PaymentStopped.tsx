import Link from "next/link";

export default function PaymentStopped({ title, batch }: { title: string; batch?: string }) {
  const back = batch && /^[a-f0-9]{24}$/i.test(batch) ? `/batches/${batch}` : "/batches";
  return (
    <section className="mx-auto grid max-w-lg justify-items-center gap-4 px-4 py-16 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p>Nothing was charged. You can try again.</p>
      <Link href={back} className="btn btn-primary">Back to batch</Link>
    </section>
  );
}