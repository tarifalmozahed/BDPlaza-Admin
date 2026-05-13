interface StatCardProps {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendUp?: boolean;
  subtitle?: string;
  accentClass: string;
  icon: React.ReactNode;
}

export default function StatCard({
  id,
  label,
  value,
  trend,
  trendUp = true,
  subtitle,
  accentClass,
  icon,
}: StatCardProps) {
  return (
    <div
      id={id}
      className="glass-card glass-card-hover"
      style={{ padding: 22, display: "flex", flexDirection: "column", gap: 16 }}
    >
      {/* Top row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <p
            style={{
              margin: 0,
              fontSize: 12,
              fontWeight: 600,
              color: "var(--color-text-secondary)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {label}
          </p>
          <p
            style={{
              margin: "6px 0 0",
              fontSize: 28,
              fontWeight: 700,
              color: "var(--color-text-primary)",
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            {value}
          </p>
          {subtitle && (
            <p
              style={{
                margin: "4px 0 0",
                fontSize: 11.5,
                color: "var(--color-text-muted)",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Icon accent */}
        <div
          className={accentClass}
          style={{
            width: 46,
            height: 46,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      </div>

      {/* Trend */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 3,
            padding: "2px 8px",
            borderRadius: 6,
            fontSize: 11.5,
            fontWeight: 700,
            background: trendUp
              ? "var(--color-success-bg)"
              : "var(--color-danger-bg)",
            color: trendUp ? "var(--color-success)" : "var(--color-danger)",
          }}
        >
          {trendUp ? "▲" : "▼"} {trend}
        </span>
        <span
          style={{
            fontSize: 11.5,
            color: "var(--color-text-muted)",
          }}
        >
          vs last month
        </span>
      </div>
    </div>
  );
}
