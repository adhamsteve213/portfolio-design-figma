import { useState } from "react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const inp: React.CSSProperties = {
    fontFamily: "'JetBrains Mono',monospace", fontSize: "0.82rem",
    background: "#12161f", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "6px", color: "#e8eaf0", padding: "0.72rem 0.9rem",
    outline: "none", width: "100%", transition: "border-color 0.2s",
  };

  const contacts = [
    { icon: "✉", label: "Email", val: "hello@yourname.dev" },
    { icon: "⌘", label: "GitHub", val: "github.com/yourname" },
    { icon: "in", label: "LinkedIn", val: "linkedin.com/in/yourname" },
    { icon: "◎", label: "Location", val: "Remote / Worldwide" },
  ];

  return (
    <section id="contact" style={{ background: "#080a0f", padding: "5rem 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.25rem" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem", color: "#00f5a0", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "0.6rem" }}>{"// 04 — Contact"}</div>
          <h2 style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, fontSize: "clamp(1.6rem,4vw,2.5rem)", color: "#e8eaf0", letterSpacing: "-0.03em" }}>Let's Build Something</h2>
        </div>

        <div style={{ display: "grid", gap: "3rem" }} className="contact-grid">
          {/* Info */}
          <div>
            <p style={{ fontFamily: "'Inter',sans-serif", color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.75, marginBottom: "2rem", maxWidth: "380px" }}>
              Have a project in mind? Whether it's a complex full-stack system or a clean UI/UX redesign, I'm ready to collaborate. Drop me a message and I'll get back within 24 hours.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {contacts.map(c => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: "0.9rem", padding: "0.85rem 1.1rem", background: "#0e1117", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px" }}>
                  <div style={{ width: "34px", height: "34px", borderRadius: "7px", background: "rgba(0,245,160,0.08)", border: "1px solid rgba(0,245,160,0.18)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono',monospace", fontSize: "0.75rem", color: "#00f5a0", flexShrink: 0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280", letterSpacing: "0.12em", textTransform: "uppercase" }}>{c.label}</div>
                    <div style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.85rem", color: "#e8eaf0", marginTop: "0.1rem" }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }} className="form-row">
              {(["Name", "Email"] as const).map(f => (
                <div key={f} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280", letterSpacing: "0.14em", textTransform: "uppercase" }}>{f}</label>
                  <input required type={f === "Email" ? "email" : "text"} style={inp}
                    placeholder={f === "Name" ? "John Doe" : "john@example.com"}
                    value={form[f.toLowerCase() as "name" | "email"]}
                    onChange={e => setForm({ ...form, [f.toLowerCase()]: e.target.value })}
                    onFocus={e => (e.target.style.borderColor = "rgba(0,245,160,0.4)")}
                    onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <label style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280", letterSpacing: "0.14em", textTransform: "uppercase" }}>Subject</label>
              <input style={inp} placeholder="Project collaboration" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                onFocus={e => (e.target.style.borderColor = "rgba(0,245,160,0.4)")} onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <label style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.6rem", color: "#6b7280", letterSpacing: "0.14em", textTransform: "uppercase" }}>Message</label>
              <textarea required rows={5} style={{ ...inp, resize: "vertical" }} placeholder="Tell me about your project..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                onFocus={e => (e.target.style.borderColor = "rgba(0,245,160,0.4)")} onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")} />
            </div>
            <button type="submit" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: sent ? "#00d488" : "#00f5a0", color: "#080a0f", border: "none", padding: "0.82rem 2rem", borderRadius: "5px", cursor: "pointer", alignSelf: "flex-start", transition: "all 0.2s" }}>
              {sent ? "✓ Message Sent!" : "Send Message →"}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (min-width: 700px) { .contact-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .form-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
