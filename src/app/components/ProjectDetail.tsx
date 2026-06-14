import type { Project } from "./Work";

const TYPE_COLOR: Record<string, string> = {
  "Full-Stack": "#00f5a0",
  "UI/UX": "#f43f5e",
  "AI Automation": "#a855f7",
  CMS: "#f59e0b",
  Backend: "#00b4ff",
};

interface Props {
  project: Project;
  onBack: () => void;
}

export function ProjectDetail({ project: p, onBack }: Props) {
  const tc = TYPE_COLOR[p.type] || "#00f5a0";

  return (
    <div style={{ minHeight: "100vh", background: "#080a0f", paddingTop: "80px", fontFamily: "'Inter',sans-serif" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.25rem 5rem" }}>

        {/* Back */}
        <button onClick={onBack} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280", background: "none", border: "1px solid rgba(255,255,255,0.08)", padding: "0.5rem 1rem", borderRadius: "5px", cursor: "pointer", marginBottom: "2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          ← Back to Work
        </button>

        {/* Hero image */}
        <div style={{ width: "100%", height: "320px", borderRadius: "12px", overflow: "hidden", position: "relative", background: "#12161f", marginBottom: "2rem" }}>
          <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%,rgba(8,10,15,0.65))" }} />
          <span style={{ position: "absolute", top: "14px", left: "14px", fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: tc, background: `${tc}18`, border: `1px solid ${tc}35`, padding: "0.3rem 0.75rem", borderRadius: "4px" }}>{p.type}</span>
        </div>

        {/* Meta row */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", marginBottom: "1.75rem", padding: "1rem 1.25rem", background: "#0e1117", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px" }}>
          {[["Year", p.year], ["Role", p.role], ["Type", p.type]].map(([label, val]) => (
            <div key={label}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.2rem" }}>{label}</div>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.85rem", fontWeight: 700, color: "#e8eaf0" }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Title + description */}
        <h1 style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, fontSize: "clamp(1.6rem,4vw,2.4rem)", color: "#e8eaf0", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "1rem" }}>{p.title}</h1>
        <p style={{ color: "#9ca3af", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "2rem" }}>{p.description}</p>

        {/* Highlights */}
        <div style={{ background: "#0e1117", border: `1px solid ${tc}25`, borderRadius: "10px", padding: "1.5rem", marginBottom: "2rem" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: tc, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1rem" }}>Key Highlights</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {p.highlights.map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: tc, flexShrink: 0 }} />
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.88rem", color: "#d1d5db" }}>{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: "#6b7280", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Tech Stack</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {p.tags.map(t => (
              <span key={t} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.72rem", letterSpacing: "0.06em", color: "#9ca3af", border: "1px solid rgba(255,255,255,0.1)", padding: "0.35rem 0.8rem", borderRadius: "5px", background: "#0e1117" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
