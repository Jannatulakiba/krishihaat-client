import { requireRole } from "@/lib/guard";
import BatchForm from "./BatchForm";

export default async function AddBatchPage() {
  const user = await requireRole("operator");
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Add a batch</h1>
      {user.isVerified ? (
        <>
          <p>{user.farmName}: {user.name} ({user.email})</p>
          <BatchForm />
        </>
      ) : (
        <div role="alert" className="alert alert-warning">
          Your account is waiting for admin verification. You can create batches after you are verified.
        </div>
      )}
    </div>
  );
}