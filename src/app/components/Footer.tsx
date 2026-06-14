interface FooterProps {
  onNav: (section: string) => void;
}

export function Footer({ onNav }: FooterProps) {
  const links = [
    { label: "Home", action: () => { onNav("home"); window.scrollTo({ top: 0, behavior: "smooth" }); } },
    { label: "Skills", action: () => { onNav("home"); setTimeout(() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }), 80); } },
    { label: "Work", action: () => { onNav("home"); setTimeout(() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }), 80); } },
    { label: "Contact", action: () => { onNav("home"); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 80); } },
  ];

  return (
    <footer style={{ background: "#080a0f", borderTop: "1px solid rgba(0,245,160,0.1)", padding: "2.5rem 0 1.75rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.25rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", marginBottom: "1.75rem" }}>
          <div>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#00f5a0", fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.02em" }}>&lt;DEV/&gt;</span>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.78rem", color: "#6b7280", marginTop: "0.35rem" }}>Full-Stack Developer &amp; UI/UX Designer</p>
          </div>
          <div style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
            {links.map(l => (
              <button key={l.label} onClick={l.action} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280", background: "none", border: "none", cursor: "pointer", padding: "0.4rem 0.75rem", borderRadius: "4px", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#00f5a0")} onMouseOut={e => (e.currentTarget.style.color = "#6b7280")}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ height: "1px", background: "rgba(255,255,255,0.04)", marginBottom: "1.5rem" }} />
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: "#6b7280", letterSpacing: "0.06em" }}>© 2026 — All rights reserved</span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: "#6b7280" }}>
            Built with <span style={{ color: "#00f5a0" }}>React</span> + <span style={{ color: "#00f5a0" }}>Tailwind</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
