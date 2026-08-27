import { useState } from "react";
import Chat from "./components/Chat";
import Dashboard from "./components/Dashboard";
import "./index.css";

// Simple deterministic userId (in a real app this would come from auth)
const USER_ID = "demo-user-001";

const NAV_ITEMS = [
  { id: "chat", label: "Learning Path", icon: "✦", description: "Get your AI path" },
  { id: "dashboard", label: "Dashboard", icon: "◈", description: "Track progress" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <div className="app-layout">
      {/* ── Topbar ── */}
      <header className="topbar">
        <div className="topbar-brand">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="14" fill="url(#grad)" />
            <path d="M8 14l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="28" y2="28">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          PathAI — Learning Path Recommender
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            background: "rgba(16,185,129,0.1)",
            border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: 20,
            fontSize: "0.75rem",
            color: "#6ee7b7",
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", animation: "pulse-glow 2s ease infinite" }} />
            TF-IDF + Groq Active
          </div>
          <div style={{
            padding: "5px 12px",
            background: "rgba(99,102,241,0.1)",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 20,
            fontSize: "0.75rem",
            color: "var(--text-accent)",
          }}>
            HCLTech AMPlified · Round 2
          </div>
        </div>
      </header>

      {/* ── Sidebar ── */}
      <nav className="sidebar">
        <div style={{ padding: "4px 14px 16px", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)" }}>
          Navigation
        </div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link ${activeTab === item.id ? "active" : ""}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
            <div>
              <div>{item.label}</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 1 }}>
                {item.description}
              </div>
            </div>
          </button>
        ))}

        <div style={{ marginTop: "auto", padding: "16px 14px", borderTop: "1px solid var(--border-subtle)" }}>
          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Session
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#6366f1" }} />
            {USER_ID}
          </div>
          <div style={{ marginTop: 8, fontSize: "0.7rem", color: "var(--text-muted)" }}>
            Powered by Groq · llama-3.3-70b
          </div>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main className="main-content">
        {activeTab === "chat" && <Chat userId={USER_ID} />}
        {activeTab === "dashboard" && <Dashboard userId={USER_ID} />}
      </main>
    </div>
  );
}
