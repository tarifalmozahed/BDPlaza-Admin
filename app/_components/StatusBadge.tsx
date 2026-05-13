type StatusVariant =
  | "in-stock"
  | "out-of-stock"
  | "low-stock"
  | "pending"
  | "processing"
  | "completed"
  | "cancelled"
  | "shipped"
  | "active"
  | "inactive"
  | "verified"
  | "unverified"
  | "single"
  | "variable";

interface StatusBadgeProps {
  status: StatusVariant;
  label?: string;
}

const CONFIG: Record<StatusVariant, { label: string; className: string }> = {
  "in-stock":     { label: "In Stock",     className: "badge badge-success" },
  "out-of-stock": { label: "Out of Stock", className: "badge badge-danger" },
  "low-stock":    { label: "Low Stock",    className: "badge badge-warning" },
  pending:        { label: "Pending",      className: "badge badge-warning" },
  processing:     { label: "Processing",   className: "badge badge-info" },
  completed:      { label: "Completed",    className: "badge badge-success" },
  cancelled:      { label: "Cancelled",    className: "badge badge-danger" },
  shipped:        { label: "Shipped",      className: "badge badge-purple" },
  active:         { label: "Active",       className: "badge badge-success" },
  inactive:       { label: "Inactive",     className: "badge badge-muted" },
  verified:       { label: "Verified",     className: "badge badge-success" },
  unverified:     { label: "Unverified",   className: "badge badge-warning" },
  single:         { label: "Single",       className: "badge badge-info" },
  variable:       { label: "Variable",     className: "badge badge-purple" },
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const cfg = CONFIG[status] ?? { label: status, className: "badge badge-muted" };
  return (
    <span className={cfg.className}>
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: "currentColor",
          display: "inline-block",
          opacity: 0.8,
        }}
      />
      {label ?? cfg.label}
    </span>
  );
}
