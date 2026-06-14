import { useState } from "react";

type Cat = "Frontend" | "Backend" | "CMS" | "AI Automation" | "UI/UX";

const SKILLS: { name: string; logo: string; cat: Cat }[] = [
  { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", cat: "Frontend" },
  { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", cat: "Frontend" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", cat: "Frontend" },
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", cat: "Frontend" },
  { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", cat: "Frontend" },
  { name: "Sass", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg", cat: "Frontend" },
  { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", cat: "Frontend" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", cat: "Frontend" },
  { name: "Vue", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg", cat: "Frontend" },
  { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", cat: "Frontend" },
  { name: "Nuxt", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg", cat: "Frontend" },
  { name: "C#", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", cat: "Backend" },
  { name: ".NET", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg", cat: "Backend" },
  { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg", cat: "Backend" },
  { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", cat: "Backend" },
  { name: "Django", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg", cat: "Backend" },
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", cat: "Backend" },
  { name: "Laravel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", cat: "Backend" },
  { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", cat: "Backend" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", cat: "Backend" },
  { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", cat: "Backend" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", cat: "Backend" },
  { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", cat: "Backend" },
  { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg", cat: "CMS" },
  { name: "n8n", logo: "https://avatars.githubusercontent.com/u/45487711?s=200&v=4", cat: "AI Automation" },
  { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", cat: "UI/UX" },
];

const CATS: Cat[] = ["Frontend", "Backend", "CMS", "AI Automation", "UI/UX"];

const CAT_COLOR: Record<Cat, string> = {
  Frontend: "#00f5a0",
  Backend: "#00b4ff",
  CMS: "#f59e0b",
  "AI Automation": "#a855f7",
  "UI/UX": "#f43f5e",
};

function Card({ name, logo, cat }: { name: string; logo: string; cat: Cat }) {
  const [hov, setHov] = useState(false);
  const c = CAT_COLOR[cat];
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? "#12161f" : "#0e1117",
        border: `1px solid ${hov ? c + "45" : "rgba(255,255,255,0.06)"}`,
        borderRadius: "10px", padding: "1.4rem 0.75rem",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.65rem",
        transition: "all 0.22s", transform: hov ? "translateY(-3px)" : "none",
        boxShadow: hov ? `0 0 20px ${c}18` : "none", cursor: "default",
      }}
    >
      <div style={{ width: "48px", height: "48px", borderRadius: "10px", background: hov ? `${c}15` : "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", padding: "9px", transition: "all 0.22s" }}>
        <img src={logo} alt={name} style={{ width: "30px", height: "30px", objectFit: "contain", filter: name === "Express.js" || name === "Next.js" ? "invert(1)" : "none" }} onError={e => { (e.target as HTMLImageElement).style.opacity = "0"; }} />
      </div>
      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.68rem", fontWeight: 600, color: hov ? "#e8eaf0" : "#6b7280", letterSpacing: "0.05em", textAlign: "center", transition: "color 0.22s" }}>{name}</span>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState<Cat>("Frontend");
  const c = CAT_COLOR[active];

  return (
    <section id="skills" style={{ background: "#080a0f", padding: "5rem 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.25rem" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: "#00f5a0", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "0.6rem" }}>{"// 02 — Tech Stack"}</div>
          <h2 style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, fontSize: "clamp(1.6rem,4vw,2.5rem)", color: "#e8eaf0", letterSpacing: "-0.03em" }}>Skills &amp; Technologies</h2>
        </div>

        {/* Sub-nav tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          {CATS.map(cat => {
            const isA = cat === active;
            const col = CAT_COLOR[cat];
            return (
              <button key={cat} onClick={() => setActive(cat)} style={{
                fontFamily: "'JetBrains Mono',monospace", fontSize: "0.68rem", fontWeight: 700,
                letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.42rem 1rem",
                borderRadius: "6px", border: `1px solid ${isA ? col + "50" : "rgba(255,255,255,0.08)"}`,
                background: isA ? `${col}18` : "transparent", color: isA ? col : "#6b7280",
                cursor: "pointer", transition: "all 0.2s",
              }}>
                {cat} <span style={{ opacity: 0.6, fontSize: "0.6rem" }}>({SKILLS.filter(s => s.cat === cat).length})</span>
              </button>
            );
          })}
        </div>

        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: c, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.25rem" }}>{`> ${active}`}</div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(105px,1fr))", gap: "0.65rem" }}>
          {SKILLS.filter(s => s.cat === active).map(s => <Card key={s.name} {...s} />)}
        </div>
      </div>
    </section>
  );
}
