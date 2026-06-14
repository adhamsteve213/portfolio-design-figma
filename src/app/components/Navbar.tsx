import { useState, useEffect } from "react";

const NAV = ["Home", "Skills", "Work", "Contact"];

interface NavbarProps {
  page: string;
  onNav: (page: string) => void;
}

export function Navbar({ page, onNav }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const handle = (label: string) => {
    setMenuOpen(false);
    if (label === "Home") { onNav("home"); return; }
    if (label === "Skills") { onNav("home"); setTimeout(() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }), 80); return; }
    if (label === "Work") { onNav("home"); setTimeout(() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }), 80); return; }
    if (label === "Contact") { onNav("home"); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 80); return; }
  };

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(8,10,15,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,245,160,0.1)" : "none",
        transition: "all 0.3s",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.25rem", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => onNav("home")} style={{ fontFamily: "'JetBrains Mono',monospace", color: "#00f5a0", fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.02em", background: "none", border: "none", cursor: "pointer" }}>
          &lt;DEV/&gt;
        </button>

        {/* Desktop */}
        <div style={{ display: "flex", gap: "4px" }} className="hidden-mobile">
          {NAV.map(l => (
            <button key={l} onClick={() => handle(l)} style={{
              fontFamily: "'JetBrains Mono',monospace", fontSize: "0.72rem", fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.4rem 1rem",
              borderRadius: "4px", cursor: "pointer", transition: "all 0.2s", border: "1px solid transparent",
              color: "#6b7280", background: "transparent",
            }}
              onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = "#00f5a0"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,160,0.2)"; }}
              onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = "#6b7280"; (e.currentTarget as HTMLElement).style.borderColor = "transparent"; }}
            >{l}</button>
          ))}
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", display: "none" }} className="show-mobile">
          <div style={{ width: "22px", display: "flex", flexDirection: "column", gap: "5px" }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{ display: "block", height: "2px", background: "#00f5a0", borderRadius: "2px", transition: "all 0.3s", transform: menuOpen && i === 0 ? "rotate(45deg) translate(5px,5px)" : menuOpen && i === 1 ? "scaleX(0)" : menuOpen && i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
            ))}
          </div>
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "rgba(8,10,15,0.98)", borderTop: "1px solid rgba(0,245,160,0.1)", padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {NAV.map(l => (
            <button key={l} onClick={() => handle(l)} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280", background: "none", border: "none", textAlign: "left", padding: "0.65rem 0", cursor: "pointer" }}>{l}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) { .hidden-mobile { display: none !important; } .show-mobile { display: block !important; } }
        @media (min-width: 641px) { .show-mobile { display: none !important; } }
      `}</style>
    </nav>
  );
}
