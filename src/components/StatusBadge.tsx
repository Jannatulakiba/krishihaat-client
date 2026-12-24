const colors: Record<string, string> = {
  pending: "badge-ghost", confirmed: "badge-info", dispatched: "badge-secondary", delivered: "badge-success",
  cancelled: "badge-accent", failed: "badge-error", unpaid: "badge-ghost", paid: "badge-success",
  refund_pending: "badge-warning", VALID: "badge-success", FAILED: "badge-error", CANCELLED: "badge-accent", open: "badge-primary",
  active: "badge-success", inactive: "badge-ghost", verified: "badge-success", unverified: "badge-ghost",
  admin: "badge-accent", operator: "badge-secondary", user: "badge-ghost",
};

export default function StatusBadge({ value }: { value: string }) {
  return <span className={`badge whitespace-nowrap capitalize ${colors[value] ?? ""}`}>{value.replace("_", " ").toLowerCase()}</span>;
}