interface EmptyStateProps {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCta?: () => void;
}

export default function EmptyState({
  title,
  description,
  ctaLabel,
  ctaHref,
  onCta,
}: EmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px 24px",
        gap: 16,
        textAlign: "center",
      }}
    >
      {/* Illustration */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 20,
          background: "var(--color-brand-muted)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 4,
        }}
      >
        <svg
          width={36}
          height={36}
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
          <path d="M12 8v4M10 10h4" />
        </svg>
      </div>

      <div>
        <h3
          style={{
            margin: 0,
            fontSize: 16,
            fontWeight: 700,
            color: "var(--color-text-primary)",
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            margin: "6px 0 0",
            fontSize: 13.5,
            color: "var(--color-text-secondary)",
            maxWidth: 300,
            lineHeight: 1.5,
          }}
        >
          {description}
        </p>
      </div>

      {(ctaLabel && ctaHref) && (
        <a id="empty-state-cta" href={ctaHref} className="btn-primary">
          <svg
            width={14}
            height={14}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12l7-7 7 7" />
          </svg>
          {ctaLabel}
        </a>
      )}

      {(ctaLabel && onCta) && (
        <button id="empty-state-cta" onClick={onCta} className="btn-primary">
          <svg
            width={14}
            height={14}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12l7-7 7 7" />
          </svg>
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
