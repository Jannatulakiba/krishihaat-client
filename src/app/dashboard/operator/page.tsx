import { requireRole } from "@/lib/guard";
import Stats from "./Stats";

export default async function OperatorOverview() {
  const user = await requireRole("operator");
  return (
    <div className="grid gap-4">
      {!user.isVerified && (
        <div role="alert" className="alert alert-warning">Your account is waiting for admin verification. You can create batches after you are verified.</div>
      )}
      <h1 className="text-2xl font-bold">Overview</h1>
      <Stats />
    </div>
  );
}