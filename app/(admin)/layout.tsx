import Sidebar from "@/app/_components/Sidebar";
import Topbar from "@/app/_components/Topbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        background: "var(--color-bg-base)",
      }}
    >
      {/* Sticky sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minWidth: 0,
          background: "var(--color-bg-base)",
        }}
      >
        {/* Sticky topbar */}
        <Topbar />

        {/* Scrollable page content */}
        <main
          id="admin-main-content"
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "40px",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
