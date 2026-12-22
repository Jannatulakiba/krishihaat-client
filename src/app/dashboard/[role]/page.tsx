import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function Overview({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  if (!["user", "operator", "admin"].includes(role)) notFound();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (session.user.role !== role) redirect(`/dashboard/${session.user.role}`);

  return (
    <>
      {role === "operator" && !session.user.isVerified && (
        <div role="alert" className="alert alert-warning mb-4">
          Your account is waiting for admin verification. You can create batches after you are verified.
        </div>
      )}
      <h1 className="text-2xl font-bold">Overview</h1>
    </>
  );
}
