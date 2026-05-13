"use client";

import { useState } from "react";

/* ─── Types ─── */
export interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  width?: string | number;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T extends { id: string | number }> {
  id?: string;
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
  emptyState?: React.ReactNode;
}

/* ─── chevron icons ─── */
function ChevronLeft() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
function SortIcon({ dir }: { dir: "asc" | "desc" | null }) {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      {dir === "asc" ? (
        <path d="M12 5v14M5 12l7-7 7 7" />
      ) : dir === "desc" ? (
        <path d="M12 19V5M5 12l7 7 7-7" />
      ) : (
        <>
          <path d="M12 5v14" opacity={0.35} />
          <path d="M5 9l7-7 7 7" opacity={0.35} />
          <path d="M5 15l7 7 7-7" opacity={0.35} />
        </>
      )}
    </svg>
  );
}

export default function DataTable<T extends { id: string | number }>({
  id = "data-table",
  columns,
  data,
  pageSize = 10,
  emptyState,
}: DataTableProps<T>) {
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  /* ─── Sort ─── */
  const sorted = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = (a as Record<string, unknown>)[sortKey];
    const bVal = (b as Record<string, unknown>)[sortKey];
    if (aVal === bVal) return 0;
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
    return sortDir === "asc" ? cmp : -cmp;
  });

  /* ─── Paginate ─── */
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const sliced = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function handleSort(col: Column<T>) {
    if (!col.sortable) return;
    const key = col.key as string;
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  return (
    <div id={id} className="glass-card" style={{ overflow: "hidden" }}>
      {/* Table wrapper */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 13.5,
          }}
        >
          {/* Head */}
          <thead>
            <tr
              style={{
                borderBottom: "1px solid var(--color-border)",
                background: "rgba(79,110,247,0.04)",
              }}
            >
              {columns.map((col) => (
                <th
                  key={col.key as string}
                  onClick={() => handleSort(col)}
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: "var(--color-text-secondary)",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    width: col.width,
                    cursor: col.sortable ? "pointer" : "default",
                    userSelect: "none",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    {col.label}
                    {col.sortable && (
                      <SortIcon
                        dir={
                          sortKey === (col.key as string)
                            ? sortDir
                            : null
                        }
                      />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {sliced.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  style={{ textAlign: "center", padding: "48px 16px" }}
                >
                  {emptyState ?? (
                    <span style={{ color: "var(--color-text-muted)", fontSize: 13 }}>
                      No records found.
                    </span>
                  )}
                </td>
              </tr>
            ) : (
              sliced.map((row, i) => (
                <tr
                  key={row.id}
                  className="data-table-row"
                  style={{
                    borderBottom:
                      i < sliced.length - 1
                        ? "1px solid var(--color-border)"
                        : "none",
                  }}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key as string}
                      style={{
                        padding: "13px 16px",
                        color: "var(--color-text-primary)",
                        verticalAlign: "middle",
                      }}
                    >
                      {col.render
                        ? col.render(row)
                        : String(
                            (row as Record<string, unknown>)[col.key as string] ?? "—"
                          )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 20px",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <span style={{ fontSize: 12.5, color: "var(--color-text-muted)" }}>
            Showing {(currentPage - 1) * pageSize + 1}–
            {Math.min(currentPage * pageSize, data.length)} of {data.length} results
          </span>
          <div style={{ display: "flex", gap: 4 }}>
            <button
              id={`${id}-prev`}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{
                width: 30,
                height: 30,
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                background: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
                opacity: currentPage === 1 ? 0.4 : 1,
                transition: "all 0.15s",
                color: "var(--color-text-secondary)",
              }}
            >
              <ChevronLeft />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  style={{
                    width: 30,
                    height: 30,
                    border: "1px solid",
                    borderColor: currentPage === p ? "var(--color-brand)" : "var(--color-border)",
                    borderRadius: 8,
                    background: currentPage === p ? "var(--color-brand)" : "white",
                    color: currentPage === p ? "#fff" : "var(--color-text-secondary)",
                    fontSize: 12.5,
                    fontWeight: currentPage === p ? 700 : 500,
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  {p}
                </button>
              );
            })}
            <button
              id={`${id}-next`}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{
                width: 30,
                height: 30,
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                background: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                opacity: currentPage === totalPages ? 0.4 : 1,
                transition: "all 0.15s",
                color: "var(--color-text-secondary)",
              }}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
