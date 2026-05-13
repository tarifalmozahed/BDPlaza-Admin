"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@bdplaza.com");
  const [password, setPassword] = useState("password123");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate a brief loading state for "smart" feel
    setTimeout(() => {
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(at 0% 0%, hsla(225, 100%, 94%, 1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(242, 100%, 91%, 1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(210, 100%, 95%, 1) 0, transparent 50%), radial-gradient(at 0% 100%, hsla(240, 100%, 93%, 1) 0, transparent 50%)",
        backgroundColor: "#f8faff",
        padding: 20
      }}
    >
      <div
        className="glass-card"
        style={{
          width: "100%",
          maxWidth: 420,
          padding: "40px 32px",
          textAlign: "center",
          animation: "fadeIn 0.6s ease-out"
        }}
      >
        {/* Logo */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: "linear-gradient(135deg, #4F6EF7 0%, #7C93FF 100%)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 800,
              color: "#fff",
              boxShadow: "0 4px 12px rgba(79, 110, 247, 0.3)"
            }}
          >
            BP
          </div>
          <div style={{ textAlign: "left" }}>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: "var(--color-text-primary)", margin: 0, letterSpacing: "-0.03em" }}>BD Plaza</h1>
            <p style={{ fontSize: 12, color: "var(--color-text-muted)", margin: 0, fontWeight: 500 }}>ADMIN PORTAL</p>
          </div>
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 700, color: "var(--color-text-primary)", marginBottom: 8 }}>Welcome back</h2>
        <p style={{ fontSize: 14, color: "var(--color-text-secondary)", marginBottom: 32 }}>Please enter your details to sign in.</p>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: 8, display: "block" }}>Email Address</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)", display: "flex", pointerEvents: "none" }}>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="m22 6-10 7L2 6" /></svg>
              </span>
              <input
                type="email"
                className="search-input"
                style={{ width: "100%", paddingLeft: 38, background: "white" }}
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ textAlign: "left" }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: 8, display: "block" }}>Password</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)", display: "flex", pointerEvents: "none" }}>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              </span>
              <input
                type="password"
                className="search-input"
                style={{ width: "100%", paddingLeft: 38, background: "white" }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: "var(--color-text-secondary)" }}>
              <input type="checkbox" style={{ accentColor: "var(--color-brand)" }} />
              Remember me
            </label>
            <a href="#" style={{ fontSize: 13, color: "var(--color-brand)", fontWeight: 600, textDecoration: "none" }}>Forgot password?</a>
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
            style={{
              width: "100%",
              height: 48,
              fontSize: 15,
              fontWeight: 700,
              marginTop: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10
            }}
          >
            {isLoading ? (
              <>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" className="animate-spin" style={{ animation: "spin 1s linear infinite" }}>
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4 M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Signing in...
              </>
            ) : "Sign in to Dashboard"}
          </button>
        </form>

        <p style={{ marginTop: 32, fontSize: 13, color: "var(--color-text-muted)" }}>
          Don't have an account? <a href="#" style={{ color: "var(--color-brand)", fontWeight: 600, textDecoration: "none" }}>Contact support</a>
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
