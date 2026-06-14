import { useState } from "react";

export interface Project {
  id: number;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  type: string;
  image: string;
  year: string;
  role: string;
  highlights: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    summary: "Full-stack online store with real-time inventory and Stripe payments.",
    description: "A high-performance e-commerce solution built with Next.js on the frontend and a .NET 8 Web API on the backend. Features include real-time inventory tracking via SignalR, Stripe Checkout integration, order management, and a responsive storefront optimised for Core Web Vitals.",
    tags: ["Next.js", "TypeScript", ".NET 8", "MySQL", "Stripe", "SignalR"],
    type: "Full-Stack",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop&auto=format",
    year: "2024",
    role: "Lead Developer",
    highlights: ["Real-time stock updates via WebSocket", "Stripe Checkout + webhooks", "Admin dashboard with analytics", "95+ Lighthouse performance score"],
  },
  {
    id: 2,
    title: "SaaS Analytics Dashboard",
    summary: "Multi-tenant dashboard with role-based access and live chart data.",
    description: "A SaaS analytics platform serving 500+ business clients. Built a multi-tenant architecture with Django REST Framework, JWT auth, and a React/Recharts frontend. Includes RBAC, CSV export, scheduled email reports, and a white-label theming engine.",
    tags: ["React", "Python", "Django", "MongoDB", "Recharts", "JWT"],
    type: "Full-Stack",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format",
    year: "2024",
    role: "Full-Stack Engineer",
    highlights: ["Multi-tenant RBAC architecture", "500+ active client tenants", "Scheduled PDF/email reports", "White-label theming system"],
  },
  {
    id: 3,
    title: "Design System",
    summary: "60+ Figma components mapped 1:1 to a React/Tailwind component library.",
    description: "Designed and built a comprehensive design system from scratch. The Figma library contains 60+ components with auto-layout, variants, and design tokens. Each component is mapped 1:1 to a typed React component published as a private NPM package and documented in Storybook.",
    tags: ["Figma", "React", "Tailwind CSS", "TypeScript", "Storybook"],
    type: "UI/UX",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=500&fit=crop&auto=format",
    year: "2023",
    role: "Design System Lead",
    highlights: ["60+ production components", "Figma ↔ code token sync", "Full Storybook docs", "WCAG AA accessibility"],
  },
  {
    id: 4,
    title: "Workflow Automation Hub",
    summary: "n8n-powered automation connecting CRM, email, Slack, and billing.",
    description: "Designed and deployed a centralised automation hub using n8n self-hosted on Docker. Built 40+ workflows that integrate HubSpot CRM, Stripe billing, Slack, and SendGrid. Saved the client team 30+ hours per week in manual admin tasks.",
    tags: ["n8n", "Node.js", "Express.js", "MongoDB", "Docker"],
    type: "AI Automation",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop&auto=format",
    year: "2024",
    role: "Automation Engineer",
    highlights: ["40+ live workflows", "30 hrs/week saved", "HubSpot + Stripe integration", "Self-hosted, zero vendor lock-in"],
  },
  {
    id: 5,
    title: "Real-Estate CMS",
    summary: "Custom WordPress theme with property search and map integration.",
    description: "Custom WordPress development for a real-estate agency with 1,200+ listings. Built a bespoke theme using Advanced Custom Fields Pro, a property search engine with Elasticsearch, and a Leaflet.js interactive map. Fully headless option via WP REST API.",
    tags: ["WordPress", "PHP", "MySQL", "ACF Pro", "Leaflet.js"],
    type: "CMS",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop&auto=format",
    year: "2023",
    role: "WordPress Developer",
    highlights: ["1,200+ property listings", "Elasticsearch-powered search", "Interactive map with filters", "Headless REST API mode"],
  },
  {
    id: 6,
    title: "Microservices API",
    summary: "Spring Boot microservices with Kafka event streaming and Kubernetes.",
    description: "Architected a microservices backend for a fintech startup. Services include Auth, Payments, Notifications, and Reporting — each independently deployable. Kafka handles inter-service events, with full observability via Prometheus and Grafana dashboards.",
    tags: ["Java", "Spring Boot", "MySQL", "Kafka", "Docker", "K8s"],
    type: "Backend",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop&auto=format",
    year: "2023",
    role: "Backend Architect",
    highlights: ["6 independent microservices", "Kafka event streaming", "Prometheus + Grafana monitoring", "99.9% uptime SLA"],
  },
];

const TYPE_COLOR: Record<string, string> = {
  "Full-Stack": "#00f5a0",
  "UI/UX": "#f43f5e",
  "AI Automation": "#a855f7",
  CMS: "#f59e0b",
  Backend: "#00b4ff",
};

interface WorkProps {
  onProjectClick: (p: Project) => void;
}

export function Work({ onProjectClick }: WorkProps) {
  const [hov, setHov] = useState<number | null>(null);

  return (
    <section id="work" style={{ background: "#080a0f", padding: "5rem 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.25rem" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: "#00f5a0", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "0.6rem" }}>{"// 03 — Portfolio"}</div>
          <h2 style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, fontSize: "clamp(1.6rem,4vw,2.5rem)", color: "#e8eaf0", letterSpacing: "-0.03em" }}>Work Samples</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(310px,1fr))", gap: "1rem" }}>
          {PROJECTS.map(p => {
            const isH = hov === p.id;
            const tc = TYPE_COLOR[p.type] || "#00f5a0";
            return (
              <div key={p.id} onMouseEnter={() => setHov(p.id)} onMouseLeave={() => setHov(null)}
                onClick={() => onProjectClick(p)}
                style={{
                  background: "#0e1117", border: `1px solid ${isH ? tc + "35" : "rgba(255,255,255,0.06)"}`,
                  borderRadius: "12px", overflow: "hidden", cursor: "pointer",
                  transition: "all 0.28s", transform: isH ? "translateY(-4px)" : "none",
                  boxShadow: isH ? `0 16px 48px rgba(0,0,0,0.5),0 0 0 1px ${tc}20` : "none",
                }}>
                <div style={{ height: "190px", overflow: "hidden", position: "relative", background: "#12161f" }}>
                  <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s", transform: isH ? "scale(1.05)" : "scale(1)" }} />
                  <div style={{ position: "absolute", inset: 0, background: isH ? "rgba(8,10,15,0.25)" : "rgba(8,10,15,0.45)", transition: "all 0.3s" }} />
                  <span style={{ position: "absolute", top: "10px", left: "10px", fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: tc, background: `${tc}18`, border: `1px solid ${tc}35`, padding: "0.28rem 0.65rem", borderRadius: "4px" }}>{p.type}</span>
                  <span style={{ position: "absolute", top: "10px", right: "10px", fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280", background: "rgba(8,10,15,0.7)", padding: "0.28rem 0.6rem", borderRadius: "4px" }}>{p.year}</span>
                </div>
                <div style={{ padding: "1.2rem" }}>
                  <h3 style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.95rem", fontWeight: 700, color: "#e8eaf0", marginBottom: "0.5rem", letterSpacing: "-0.01em" }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.82rem", color: "#6b7280", lineHeight: 1.6, marginBottom: "0.9rem" }}>{p.summary}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "0.9rem" }}>
                    {p.tags.slice(0, 4).map(t => <span key={t} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", letterSpacing: "0.06em", color: "#6b7280", border: "1px solid rgba(255,255,255,0.07)", padding: "0.22rem 0.55rem", borderRadius: "4px" }}>{t}</span>)}
                    {p.tags.length > 4 && <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280" }}>+{p.tags.length - 4}</span>}
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.68rem", color: tc, letterSpacing: "0.06em" }}>View details →</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
