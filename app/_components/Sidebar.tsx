"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ─── Icon Components (Lucide-like thin style) ─── */
const Icons = {
  Dashboard: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
  ),
  Catalog: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
  ),
  Orders: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
  ),
  Vendors: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  ChevronDown: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
  ),
  Dot: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /></svg>
  )
};

/* ─── Nav Data ─── */
interface NavSubItem {
  label: string;
  href: string;
  badge?: number;
}

interface NavGroup {
  label: string;
  icon: React.ReactNode;
  children: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Catalog",
    icon: <Icons.Catalog />,
    children: [
      { label: "Main Categories", href: "/catalog/main-categories" },
      { label: "Categories", href: "/catalog/categories" },
      { label: "Sub Categories", href: "/catalog/sub-categories" },
      { label: "Units (UOM)", href: "/catalog/units" },
    ],
  },
  {
    label: "Orders",
    icon: <Icons.Orders />,
    children: [
      { label: "Pending Orders", href: "/orders/pending" },
      { label: "Order List", href: "/orders/list" },
      { label: "WhatsApp Inquiries", href: "/orders/whatsapp" },
    ],
  },
  {
    label: "Vendors",
    icon: <Icons.Vendors />,
    children: [
      { label: "Vendor List", href: "/vendors/list" },
      { label: "Vendor Requests", href: "/vendors/requests" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Catalog: true,
    Orders: true,
    Vendors: true,
  });

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isActive = (href: string) => pathname === href;
  const isGroupActive = (group: NavGroup) => group.children.some(child => pathname.startsWith(child.href));

  return (
    <aside
      id="admin-sidebar"
      style={{
        width: 280,
        minWidth: 280,
        height: "100vh",
        background: "var(--color-sidebar-bg)",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        borderRight: "1px solid var(--color-sidebar-border)",
        zIndex: 50,
      }}
    >
      {/* Brand Logo */}
      <div style={{ padding: "28px 24px", borderBottom: "1px solid var(--color-sidebar-border)", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              background: "var(--color-brand)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 800,
              color: "#fff",
              boxShadow: "0 4px 12px var(--color-brand-muted)",
            }}
          >
            BP
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--color-text-primary)", letterSpacing: "-0.01em" }}>
              BD Plaza
            </div>
            <div style={{ fontSize: 11, color: "var(--color-text-muted)", fontWeight: 500 }}>
              E-Commerce Management
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "0 12px 20px" }}>
        <div className="section-label">General</div>
        <Link
          href="/dashboard"
          className={`sidebar-item ${isActive("/dashboard") ? "active" : ""}`}
        >
          <Icons.Dashboard />
          <span style={{ flex: 1 }}>Dashboard</span>
        </Link>

        {NAV_GROUPS.map((group) => (
          <div key={group.label} style={{ marginTop: 4 }}>
            <div
              className={`sidebar-group-header ${isGroupActive(group) ? "active" : ""}`}
              onClick={() => toggleGroup(group.label)}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {group.icon}
                <span>{group.label}</span>
              </div>
              <div style={{ transform: openGroups[group.label] ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease" }}>
                <Icons.ChevronDown />
              </div>
            </div>

            {openGroups[group.label] && (
              <div className="sidebar-nested-container">
                {group.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={`sidebar-nested-item ${isActive(child.href) ? "active" : ""}`}
                  >
                    <Icons.Dot />
                    <span style={{ flex: 1, marginLeft: 8 }}>{child.label}</span>
                    {child.badge && (
                      <span className={`badge ${child.label.includes("Requests") || child.label.includes("Pending") ? "badge-danger" : "badge-info"}`} style={{ padding: "1px 6px", fontSize: 10 }}>
                        {child.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer Profile */}
      <div style={{ padding: "16px", borderTop: "1px solid var(--color-border)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 10px",
            borderRadius: 12,
            background: "var(--color-surface-hover)",
            cursor: "pointer",
            transition: "background 0.2s ease",
          }}
          className="glass-card-hover"
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "var(--color-brand)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            SA
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              Super Admin
            </div>
            <div style={{ fontSize: 11, color: "var(--color-text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              admin@bdplaza.com
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
