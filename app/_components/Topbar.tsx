"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

/* ─── Icon helper (Standardized) ─── */
function Icon({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Welcome back, Super Admin" },
  "/products": { title: "All Products", subtitle: "Manage your product catalog" },
  "/orders": { title: "Orders", subtitle: "Track and manage customer orders" },
  // ... rest of your map
};

export default function Topbar() {
  const pathname = usePathname();
  const [searchValue, setSearchValue] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const pageInfo = PAGE_TITLES[pathname] ?? { title: "Admin Panel", subtitle: "BD Plaza" };

  /* Click Outside Logic */
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-4 border-b border-[var(--color-sidebar-border)] bg-[var(--color-surface)] px-8">

      {/* Left — Dynamic Page Titles */}
      <div className="flex flex-col">
        <h1 className="text-[16px] font-bold tracking-tight text-[var(--color-text-primary)]">
          {pageInfo.title}
        </h1>
        <p className="text-[12px] text-[var(--color-text-secondary)]">
          {pageInfo.subtitle}
        </p>
      </div>

      {/* Right — Search + Utilities */}
      <div className="flex items-center gap-3">

        {/* Modern Search Bar */}
        <div className="relative group hidden md:block">
          <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--color-text-muted)] group-focus-within:text-[var(--color-brand)] transition-colors">
            <Icon d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" size={14} />
          </div>
          <input
            id="global-search"
            type="text"
            placeholder="Search anything..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-10 w-72 rounded-lg border border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)] pl-10 pr-12 text-sm transition-all focus:border-[var(--color-brand)] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[var(--color-brand-muted)]"
          />
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <kbd className="hidden rounded border border-[var(--color-border)] bg-white px-1.5 py-0.5 text-[10px] font-bold text-[var(--color-text-muted)] sm:inline-block">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-all ${notifOpen
                ? "border-[var(--color-brand)] bg-[var(--color-brand-light)] text-[var(--color-brand)]"
                : "border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)] text-[var(--color-text-secondary)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
              }`}
          >
            <Icon d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0" size={18} />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full border-2 border-white bg-[var(--color-danger)]" />
          </button>

          {/* Dropdown Menu */}
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-xl border border-[var(--color-border)] bg-white py-2 shadow-xl animate-in fade-in zoom-in duration-150">
              <div className="px-4 py-2 border-b border-[var(--color-border)] mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                  Notifications
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {[
                  { msg: "New vendor registration pending", time: "2m ago", color: "bg-amber-400" },
                  { msg: "Order #ORD-2847 shipped", time: "14m ago", color: "bg-emerald-500" },
                ].map((n, i) => (
                  <button key={i} className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--color-bg-base)]">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.color}`} />
                    <div className="flex flex-col">
                      <span className="text-[13px] font-medium leading-snug text-[var(--color-text-primary)]">{n.msg}</span>
                      <span className="text-[11px] text-[var(--color-text-muted)]">{n.time}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <button className="ml-1 h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-transparent bg-[var(--color-brand)] text-[13px] font-bold text-white shadow-sm transition-all hover:scale-105 active:scale-95">
          SA
        </button>
      </div>
    </header>
  );
}