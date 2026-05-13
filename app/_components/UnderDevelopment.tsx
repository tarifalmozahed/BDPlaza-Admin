import React from "react";

export default function UnderDevelopment() {
  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      height: "60vh",
      textAlign: "center",
      color: "var(--color-text-secondary)"
    }}>
      <div style={{ 
        width: 80, 
        height: 80, 
        background: "white", 
        borderRadius: "24px", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        marginBottom: 24,
        color: "var(--color-brand)",
        boxShadow: "var(--shadow-lg)",
        border: "1px solid var(--color-sidebar-border)"
      }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 19.07-1.41-1.41"/><path d="M12 22v-2"/><path d="m6.34 17.66-1.41 1.41"/><path d="M2 12h2"/><path d="m7.76 7.76-1.41-1.41"/><path d="M12 7v5l3 3"/></svg>
      </div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--color-text-primary)", marginBottom: 8 }}>Under Development</h1>
      <p style={{ maxWidth: 400, fontSize: 15, lineHeight: 1.6 }}>
        We are working hard to bring this feature to life. Please check back later for updates.
      </p>
    </div>
  );
}
