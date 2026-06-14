import profileImg from "../../imports/IMG_1835.png";

interface HeroProps {
  onViewWork: () => void;
  onContact: () => void;
}

export function Hero({ onViewWork, onContact }: HeroProps) {
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", background: "#080a0f", paddingTop: "60px" }}>
      {/* Grid bg */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,245,160,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,160,0.035) 1px,transparent 1px)", backgroundSize: "56px 56px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle,rgba(0,245,160,0.08) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "360px", height: "360px", borderRadius: "50%", background: "radial-gradient(circle,rgba(0,180,255,0.05) 0%,transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "4rem 1.25rem 3rem", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem", alignItems: "center" }} className="hero-grid">
          {/* Text */}
          <div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem", color: "#00f5a0", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "1.25rem" }}>{"// Available for hire"}</div>
            <h1 style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, fontSize: "clamp(2.2rem,8vw,3.8rem)", color: "#e8eaf0", letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "1.25rem" }}>
              Full-Stack<br /><span style={{ color: "#00f5a0" }}>Developer</span><br />&amp; UI/UX<br />Designer
            </h1>
            <p style={{ fontFamily: "'Inter',sans-serif", color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.75, maxWidth: "420px", marginBottom: "2rem" }}>
              Crafting performant, pixel-perfect digital products — from backend architecture to polished user interfaces. React, .NET, Figma, and everything in between.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <button onClick={onViewWork} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: "#00f5a0", color: "#080a0f", border: "none", padding: "0.8rem 1.75rem", borderRadius: "5px", cursor: "pointer" }}>
                View Work →
              </button>
              <button onClick={onContact} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: "transparent", color: "#00f5a0", border: "1px solid rgba(0,245,160,0.35)", padding: "0.8rem 1.75rem", borderRadius: "5px", cursor: "pointer" }}>
                Contact Me
              </button>
            </div>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginTop: "1.75rem" }}>
              {["Frontend", "Backend", "CMS", "AI Automation", "UI/UX"].map(t => (
                <span key={t} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b7280", border: "1px solid rgba(255,255,255,0.07)", padding: "0.25rem 0.75rem", borderRadius: "100px" }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Photo */}
          <div style={{ display: "flex", justifyContent: "center" }} className="hero-photo">
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", inset: "-10px", borderRadius: "14px", background: "linear-gradient(135deg,rgba(0,245,160,0.25),transparent 60%)", zIndex: 0 }} />
              <div style={{ position: "relative", zIndex: 1, width: "280px", height: "360px", borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(0,245,160,0.2)", boxShadow: "0 0 60px rgba(0,245,160,0.08)" }}>
                <img src={profileImg} alt="Developer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(transparent,rgba(8,10,15,0.55))" }} />
              </div>
              <div style={{ position: "absolute", bottom: "-14px", left: "-16px", background: "#0e1117", border: "1px solid rgba(0,245,160,0.25)", borderRadius: "8px", padding: "0.65rem 1rem", zIndex: 2 }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280", letterSpacing: "0.1em", textTransform: "uppercase" }}>Experience</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "1.3rem", fontWeight: 800, color: "#00f5a0", lineHeight: 1.2 }}>5+ yrs</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 700px) {
          .hero-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 699px) {
          .hero-photo { order: -1; }
        }
      `}</style>
    </section>
  );
}
