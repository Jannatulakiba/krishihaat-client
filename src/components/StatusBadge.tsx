const colors: Record<string, string> = {
  // Batch & order statuses — distinct, consistent across all dashboards
  open: "badge-primary",
  pending: "badge-ghost border-base-300 text-muted",
  confirmed: "badge-info",
  dispatched: "badge-warning",
  delivered: "badge-success",
  cancelled: "badge-outline border-error text-error",
  failed: "badge-error",

  // Payment statuses
  unpaid: "badge-ghost border-base-300 text-muted",
  paid: "badge-success",
  refund_pending: "badge-warning",
  VALID: "badge-success",
  FAILED: "badge-error",
  CANCELLED: "badge-outline border-error text-error",

  // Crop / operator states
  active: "badge-success",
  inactive: "badge-ghost border-base-300 text-muted",
  verified: "badge-success",
  unverified: "badge-warning",

  // Roles
  admin: "badge-primary",
  operator: "badge-warning",
  user: "badge-ghost border-base-300 text-base-content",
};

export default function StatusBadge({ value }: { value: string }) {
  return (
    <span className={`badge badge-sm whitespace-nowrap font-medium capitalize ${colors[value] ?? "badge-ghost border-base-300"}`}>
      {value.replace("_", " ").toLowerCase()}
    </span>
  );
}
