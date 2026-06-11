import { useState, useEffect, useRef } from "react";

// ─── Design Tokens ───────────────────────────────────────────────────────────
// Palette: Deep Obsidian (#0A0C0F), Steel Charcoal (#1C2027), Champagne Gold (#C9A96E),
//          Arctic White (#F7F8FA), Slate Mist (#8A9BB0), Moss Green (#3D6B4F)
// Type: Display → "Cormorant Garamond" (luxury serif), Body → "Inter" (utility clarity)
// Signature: The "Gateway Portal" — three sister concern cards that open like industrial
//            steel panels with a cinematic slide-reveal on hover

const COLORS = {
  obsidian: "#0A0C0F",
  charcoal: "#1C2027",
  gold: "#C9A96E",
  goldLight: "#E8C98A",
  white: "#F7F8FA",
  slate: "#8A9BB0",
  green: "#3D6B4F",
  greenLight: "#4E8A63",
};

// ─── Utility Hook: Intersection Observer ─────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ─── Animated Counter ────────────────────────────────────────────────────────
function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Sticky Navigation ────────────────────────────────────────────────────────
function Nav({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const pages = ["Home", "About", "Sustainability", "Buyers", "Sister Concerns", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(10,12,15,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid rgba(201,169,110,0.15)` : "none",
      transition: "all 0.4s ease",
      padding: "0 2rem",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        {/* Logo */}
        <div onClick={() => setActivePage("Home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 40, height: 40, background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`,
            borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 800, fontSize: 18, color: COLORS.obsidian, letterSpacing: -1,
          }}>M</div>
          <div>
            <div style={{ color: COLORS.white, fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 17, letterSpacing: 1.5, lineHeight: 1 }}>MAGPIE</div>
            <div style={{ color: COLORS.gold, fontSize: 9, letterSpacing: 3, fontWeight: 500, textTransform: "uppercase" }}>GROUP</div>
          </div>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
          {pages.map(p => (
            <div key={p} style={{ position: "relative" }}
              onMouseEnter={() => p === "Sister Concerns" && setMegaMenu(true)}
              onMouseLeave={() => setMegaMenu(false)}>
              <button onClick={() => { setActivePage(p); setMegaMenu(false); }} style={{
                background: "none", border: "none", cursor: "pointer",
                color: activePage === p ? COLORS.gold : COLORS.slate,
                fontSize: 12, letterSpacing: 1.5, fontWeight: 600, textTransform: "uppercase",
                padding: "8px 14px", borderRadius: 4, transition: "color 0.2s",
                borderBottom: activePage === p ? `2px solid ${COLORS.gold}` : "2px solid transparent",
              }}>{p}</button>
              {/* Mega menu for Sister Concerns */}
              {p === "Sister Concerns" && megaMenu && (
                <div style={{
                  position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)",
                  background: COLORS.charcoal, border: `1px solid rgba(201,169,110,0.2)`,
                  borderRadius: 8, padding: "1.5rem", width: 540, display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "1rem", boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                  animation: "fadeDown 0.2s ease",
                }}>
                  {SISTER_CONCERNS.map(s => (
                    <div key={s.id} onClick={() => { setActivePage(s.id); setMegaMenu(false); }} style={{
                      padding: "1rem", borderRadius: 6, cursor: "pointer",
                      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)",
                      transition: "all 0.2s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(201,169,110,0.1)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}>
                      <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
                      <div style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>{s.shortName}</div>
                      <div style={{ color: COLORS.slate, fontSize: 10, marginTop: 4, lineHeight: 1.5 }}>{s.tagline}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button onClick={() => setActivePage("Contact")} style={{
            marginLeft: 8, background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`,
            border: "none", borderRadius: 4, padding: "10px 20px", cursor: "pointer",
            color: COLORS.obsidian, fontSize: 11, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase",
          }}>Get In Touch</button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          background: "none", border: "none", cursor: "pointer", display: "none",
          flexDirection: "column", gap: 5, padding: 8,
        }} className="mobile-menu-btn">
          {[0,1,2].map(i => <div key={i} style={{ width: 24, height: 2, background: COLORS.gold, borderRadius: 2 }} />)}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: COLORS.charcoal, padding: "1rem 2rem 2rem", borderTop: `1px solid rgba(201,169,110,0.1)` }}>
          {pages.map(p => (
            <div key={p} onClick={() => { setActivePage(p); setMenuOpen(false); }} style={{
              padding: "0.75rem 0", color: activePage === p ? COLORS.gold : COLORS.white,
              borderBottom: `1px solid rgba(255,255,255,0.05)`, cursor: "pointer",
              fontSize: 13, letterSpacing: 1, fontWeight: 600,
            }}>{p}</div>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @keyframes fadeDown { from { opacity: 0; transform: translateX(-50%) translateY(-8px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideRight { from { width: 0; } to { width: 60px; } }
        @keyframes countUp { from { opacity: 0; } to { opacity: 1; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', -apple-system, sans-serif; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${COLORS.obsidian}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.gold}; border-radius: 2px; }
      `}</style>
    </nav>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const SISTER_CONCERNS = [
  { id: "Composite", shortName: "Magpie Composite", fullName: "Magpie Composite Textile Ltd.", icon: "🏭", tagline: "Vertical integration excellence", color: "#2D4A6B", accent: "#4A7FA8", products: "Woven Fabrics, Yarn, Dyeing & Finishing", capacity: "12M meters/yr", workers: 3200, established: 2004 },
  { id: "KnitWear", shortName: "Magpie Knit Wear", fullName: "Magpie Knit Wear Ltd.", icon: "🧵", tagline: "Premium knitwear manufacturing", color: "#2D4B3A", accent: "#4A8A63", products: "T-Shirts, Polos, Hoodies, Sportswear", capacity: "8M pcs/yr", workers: 2800, established: 2007 },
  { id: "ABSS", shortName: "ABSS High-Tech", fullName: "ABSS High-Tech Sweater Ltd.", icon: "🧶", tagline: "High-tech sweater innovation", color: "#4B3A2D", accent: "#8A6A4A", products: "Flat-Knit Sweaters, Cardigans, Jackets", capacity: "4M pcs/yr", workers: 1800, established: 2012 },
];

const BUYERS = [
  { name: "H&M", region: "Sweden" }, { name: "Zara", region: "Spain" }, { name: "M&S", region: "UK" },
  { name: "Next", region: "UK" }, { name: "C&A", region: "Netherlands" }, { name: "Primark", region: "Ireland" },
  { name: "Walmart", region: "USA" }, { name: "Target", region: "USA" }, { name: "Uniqlo", region: "Japan" },
  { name: "Gap", region: "USA" }, { name: "PVH Corp", region: "USA" }, { name: "Inditex", region: "Spain" },
];

const CERTIFICATIONS = [
  { name: "GOTS", full: "Global Organic Textile Standard", icon: "🌿" },
  { name: "OEKO-TEX®", full: "Standard 100 Certified", icon: "🏅" },
  { name: "ISO 9001", full: "Quality Management System", icon: "✅" },
  { name: "ISO 14001", full: "Environmental Management", icon: "♻️" },
  { name: "BSCI", full: "Business Social Compliance Initiative", icon: "🤝" },
  { name: "ACCORD", full: "Fire & Building Safety", icon: "🛡️" },
  { name: "WRAP", full: "Worldwide Responsible Accredited Production", icon: "🌐" },
  { name: "SEDEX", full: "Supplier Ethical Data Exchange", icon: "📋" },
];

const TIMELINE = [
  { year: 1998, title: "Foundation", desc: "Magpie Group established with a vision to lead Bangladesh's textile sector." },
  { year: 2004, title: "Composite Launch", desc: "Magpie Composite Textile Ltd. opens, achieving vertical integration." },
  { year: 2007, title: "Knitwear Expansion", desc: "Magpie Knit Wear Ltd. founded, doubling production capacity." },
  { year: 2012, title: "High-Tech Division", desc: "ABSS High-Tech Sweater Ltd. established with German machinery." },
  { year: 2018, title: "Sustainability Pledge", desc: "Group-wide net-zero roadmap adopted. 40% renewable energy achieved." },
  { year: 2024, title: "Global Excellence", desc: "10,000+ workforce. 45 global buyer partnerships. $320M annual revenue." },
];

const ESG_KPIS = [
  { label: "Renewable Energy", value: 42, suffix: "%", icon: "☀️", color: COLORS.green },
  { label: "Water Recycled", value: 78, suffix: "%", icon: "💧", color: "#2D6B8A" },
  { label: "Carbon Reduced", value: 35, suffix: "%", icon: "🌿", color: COLORS.green },
  { label: "Female Workforce", value: 63, suffix: "%", icon: "👩‍🏭", color: "#8A4A6B" },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection({ setActivePage }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section style={{
      minHeight: "100vh", background: COLORS.obsidian, display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
    }}>
      {/* Cinematic background grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(201,169,110,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,169,110,0.03) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      {/* Gradient orbs */}
      <div style={{
        position: "absolute", top: "10%", right: "5%", width: 500, height: 500,
        background: `radial-gradient(circle, rgba(61,107,79,0.15) 0%, transparent 70%)`,
        borderRadius: "50%", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "0%", width: 400, height: 400,
        background: `radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%)`,
        borderRadius: "50%", pointerEvents: "none",
      }} />

      {/* Vertical accent line */}
      <div style={{
        position: "absolute", left: "8%", top: "15%", bottom: "15%", width: 1,
        background: `linear-gradient(to bottom, transparent, ${COLORS.gold}, transparent)`,
        opacity: 0.3,
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "8rem 2rem 4rem", width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 760 }}>
          {/* Eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10, marginBottom: "2rem",
            opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(20px)",
            transition: "all 0.7s ease 0.1s",
          }}>
            <div style={{ width: 32, height: 1, background: COLORS.gold }} />
            <span style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase" }}>
              Bangladesh · Established 1998
            </span>
          </div>

          {/* Main headline */}
          <h1 style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
            fontWeight: 400, lineHeight: 1.08, color: COLORS.white, marginBottom: "1.5rem",
            opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(30px)",
            transition: "all 0.8s ease 0.2s",
          }}>
            Where Precision<br />
            <span style={{ color: COLORS.gold, fontStyle: "italic" }}>Meets Purpose</span>
          </h1>

          <p style={{
            color: COLORS.slate, fontSize: "clamp(1rem, 1.5vw, 1.15rem)", lineHeight: 1.8,
            maxWidth: 560, marginBottom: "3rem",
            opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(20px)",
            transition: "all 0.8s ease 0.35s",
          }}>
            Three world-class manufacturing entities. One shared commitment to quality, sustainability,
            and global partnership. Serving 45+ leading brands across Europe, America, and Asia.
          </p>

          {/* CTAs */}
          <div style={{
            display: "flex", gap: "1rem", flexWrap: "wrap",
            opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(20px)",
            transition: "all 0.8s ease 0.5s",
          }}>
            <button onClick={() => setActivePage("Sister Concerns")} style={{
              background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`,
              border: "none", borderRadius: 4, padding: "16px 32px",
              color: COLORS.obsidian, fontSize: 12, fontWeight: 800, letterSpacing: 2,
              textTransform: "uppercase", cursor: "pointer", transition: "transform 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "none"}>
              Explore Our Companies
            </button>
            <button onClick={() => setActivePage("About")} style={{
              background: "transparent", border: `1px solid rgba(201,169,110,0.4)`,
              borderRadius: 4, padding: "16px 32px", color: COLORS.white,
              fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase",
              cursor: "pointer", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.gold; e.currentTarget.style.color = COLORS.gold; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.4)"; e.currentTarget.style.color = COLORS.white; }}>
              Our Story
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{
          marginTop: "5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "2rem", borderTop: `1px solid rgba(201,169,110,0.15)`, paddingTop: "3rem",
          opacity: loaded ? 1 : 0, transition: "all 1s ease 0.7s",
        }}>
          {[
            { label: "Workforce", value: 10000, suffix: "+", unit: "Skilled Workers" },
            { label: "Capacity", value: 24, suffix: "M+", unit: "Pieces Per Year" },
            { label: "Buyers", value: 45, suffix: "+", unit: "Global Partners" },
            { label: "Revenue", value: 320, suffix: "M+", unit: "USD Annual Export" },
            { label: "Experience", value: 26, suffix: " yrs", unit: "Manufacturing Excellence" },
          ].map(s => (
            <div key={s.label}>
              <div style={{ color: COLORS.gold, fontFamily: "'Georgia', serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 700, lineHeight: 1 }}>
                <Counter end={s.value} suffix={s.suffix} />
              </div>
              <div style={{ color: COLORS.slate, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", marginTop: 6, lineHeight: 1.4 }}>{s.unit}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        opacity: 0.5,
      }}>
        <span style={{ color: COLORS.slate, fontSize: 9, letterSpacing: 3, textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${COLORS.gold}, transparent)` }} />
      </div>
    </section>
  );
}

// ─── Sister Concerns Gateway ─────────────────────────────────────────────────
function SisterGateway({ setActivePage }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(null);

  return (
    <section ref={ref} style={{ background: COLORS.charcoal, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>
            Our Companies
          </div>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: COLORS.white, fontWeight: 400 }}>
            Three Pillars of Excellence
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {SISTER_CONCERNS.map((s, i) => (
            <div key={s.id}
              onClick={() => setActivePage(s.id)}
              onMouseEnter={() => setHovered(s.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === s.id
                  ? `linear-gradient(145deg, ${s.color}, ${s.accent}22)`
                  : `linear-gradient(145deg, ${s.color}88, ${COLORS.obsidian})`,
                border: `1px solid ${hovered === s.id ? s.accent : "rgba(255,255,255,0.06)"}`,
                borderRadius: 12, padding: "2.5rem", cursor: "pointer",
                transform: inView ? (hovered === s.id ? "translateY(-8px) scale(1.01)" : "translateY(0)") : "translateY(40px)",
                opacity: inView ? 1 : 0,
                transition: `all 0.5s ease ${i * 0.12}s`,
                position: "relative", overflow: "hidden",
              }}>
              {/* Panel slide effect */}
              <div style={{
                position: "absolute", top: 0, right: 0, width: hovered === s.id ? "100%" : "0%",
                height: "3px", background: `linear-gradient(to right, transparent, ${s.accent})`,
                transition: "width 0.4s ease",
              }} />

              <div style={{ fontSize: 40, marginBottom: "1.5rem" }}>{s.icon}</div>
              <div style={{ color: COLORS.gold, fontSize: 10, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Sister Concern
              </div>
              <h3 style={{ color: COLORS.white, fontFamily: "'Georgia', serif", fontSize: "1.4rem", fontWeight: 400, marginBottom: "0.75rem", lineHeight: 1.3 }}>
                {s.fullName}
              </h3>
              <p style={{ color: COLORS.slate, fontSize: 13, lineHeight: 1.7, marginBottom: "1.5rem" }}>{s.tagline}</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1.5rem" }}>
                {[
                  { l: "Capacity", v: s.capacity },
                  { l: "Workers", v: s.workers.toLocaleString() + "+" },
                  { l: "Est.", v: s.established },
                  { l: "Products", v: "3 lines" },
                ].map(item => (
                  <div key={item.l} style={{ background: "rgba(0,0,0,0.2)", borderRadius: 6, padding: "0.6rem 0.8rem" }}>
                    <div style={{ color: COLORS.slate, fontSize: 9, letterSpacing: 2, textTransform: "uppercase" }}>{item.l}</div>
                    <div style={{ color: COLORS.white, fontSize: 13, fontWeight: 600, marginTop: 2 }}>{item.v}</div>
                  </div>
                ))}
              </div>

              <div style={{
                display: "flex", alignItems: "center", gap: 8, color: s.accent,
                fontSize: 12, fontWeight: 700, letterSpacing: 1,
              }}>
                <span>Visit Website</span>
                <span style={{ fontSize: 16, transform: hovered === s.id ? "translateX(4px)" : "none", transition: "transform 0.2s" }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Sustainability Section ──────────────────────────────────────────────────
function SustainabilitySection() {
  const [ref, inView] = useInView();

  return (
    <section ref={ref} style={{ background: COLORS.obsidian, padding: "6rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: "40%",
        background: `linear-gradient(135deg, ${COLORS.green}15, transparent)`,
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateX(-30px)", transition: "all 0.8s ease" }}>
            <div style={{ color: COLORS.green, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>
              ESG · Planet · People
            </div>
            <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: COLORS.white, fontWeight: 400, marginBottom: "1.5rem", lineHeight: 1.2 }}>
              Sustainability Is Our<br />
              <span style={{ color: COLORS.green, fontStyle: "italic" }}>Competitive Edge</span>
            </h2>
            <p style={{ color: COLORS.slate, fontSize: 14, lineHeight: 1.9, marginBottom: "2rem" }}>
              From solar-powered factories to zero-liquid discharge systems, Magpie Group has embedded environmental stewardship into every layer of our operations. We believe responsible manufacturing is not a cost — it is our most valuable asset.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {["ETP Plant", "Solar Energy", "Rainwater Harvesting", "Green Factory"].map(tag => (
                <span key={tag} style={{
                  background: `${COLORS.green}22`, border: `1px solid ${COLORS.green}44`,
                  borderRadius: 100, padding: "6px 14px", color: COLORS.green, fontSize: 11, fontWeight: 600,
                }}>{tag}</span>
              ))}
            </div>
          </div>

          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem",
            opacity: inView ? 1 : 0, transform: inView ? "none" : "translateX(30px)",
            transition: "all 0.8s ease 0.2s",
          }}>
            {ESG_KPIS.map((kpi, i) => (
              <div key={kpi.label} style={{
                background: COLORS.charcoal, borderRadius: 12, padding: "1.5rem",
                border: `1px solid rgba(255,255,255,0.05)`, textAlign: "center",
                transform: inView ? "none" : "translateY(20px)",
                transition: `all 0.6s ease ${0.1 * i}s`,
              }}>
                <div style={{ fontSize: 28, marginBottom: "0.5rem" }}>{kpi.icon}</div>
                <div style={{ color: kpi.color, fontFamily: "'Georgia', serif", fontSize: "2rem", fontWeight: 700 }}>
                  <Counter end={kpi.value} suffix={kpi.suffix} />
                </div>
                <div style={{ color: COLORS.slate, fontSize: 11, marginTop: 6, letterSpacing: 0.5 }}>{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 768px) { section > div > div { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── Buyers Section ──────────────────────────────────────────────────────────
function BuyersSection() {
  const [ref, inView] = useInView();
  const [scrollX, setScrollX] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setScrollX(x => (x + 0.3) % (BUYERS.length * 160)), 16);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} style={{ background: COLORS.charcoal, padding: "5rem 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", marginBottom: "3rem", textAlign: "center" }}>
        <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "0.75rem" }}>
          Trusted By
        </div>
        <h2 style={{
          fontFamily: "'Georgia', serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
          color: COLORS.white, fontWeight: 400,
          opacity: inView ? 1 : 0, transition: "all 0.8s ease",
        }}>Global Fashion Leaders</h2>
      </div>

      {/* Carousel */}
      <div style={{ position: "relative", overflow: "hidden", padding: "1rem 0" }}>
        <div style={{
          display: "flex", gap: "1.5rem",
          transform: `translateX(-${scrollX}px)`,
          width: "max-content",
        }}>
          {[...BUYERS, ...BUYERS, ...BUYERS].map((b, i) => (
            <div key={i} style={{
              background: COLORS.obsidian, border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8, padding: "1rem 2rem", minWidth: 140, textAlign: "center",
              flexShrink: 0,
            }}>
              <div style={{ color: COLORS.white, fontWeight: 700, fontSize: 14, letterSpacing: 0.5 }}>{b.name}</div>
              <div style={{ color: COLORS.slate, fontSize: 10, marginTop: 4, letterSpacing: 1 }}>{b.region}</div>
            </div>
          ))}
        </div>
        {/* Fade edges */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 80, background: `linear-gradient(to right, ${COLORS.charcoal}, transparent)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 80, background: `linear-gradient(to left, ${COLORS.charcoal}, transparent)`, pointerEvents: "none" }} />
      </div>
    </section>
  );
}

// ─── Timeline Section ────────────────────────────────────────────────────────
function TimelineSection() {
  const [ref, inView] = useInView(0.05);

  return (
    <section ref={ref} style={{ background: COLORS.obsidian, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "0.75rem" }}>Our Journey</div>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: COLORS.white, fontWeight: 400 }}>A Legacy of Growth</h2>
        </div>

        <div style={{ position: "relative" }}>
          {/* Center line */}
          <div style={{
            position: "absolute", left: "50%", top: 0, bottom: 0, width: 1,
            background: `linear-gradient(to bottom, transparent, ${COLORS.gold}44, ${COLORS.gold}44, transparent)`,
            transform: "translateX(-50%)",
          }} />

          {TIMELINE.map((t, i) => (
            <div key={t.year} style={{
              display: "flex", justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
              marginBottom: "3rem", position: "relative",
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : `translateX(${i % 2 === 0 ? -30 : 30}px)`,
              transition: `all 0.7s ease ${i * 0.1}s`,
            }}>
              {/* Node */}
              <div style={{
                position: "absolute", left: "50%", top: "1rem", transform: "translate(-50%, -50%)",
                width: 12, height: 12, borderRadius: "50%", background: COLORS.gold,
                border: `3px solid ${COLORS.obsidian}`, zIndex: 1,
              }} />

              <div style={{
                width: "44%", background: COLORS.charcoal, borderRadius: 10, padding: "1.5rem",
                border: `1px solid rgba(201,169,110,0.1)`,
                marginLeft: i % 2 === 0 ? 0 : undefined,
                marginRight: i % 2 !== 0 ? 0 : undefined,
              }}>
                <div style={{ color: COLORS.gold, fontFamily: "'Georgia', serif", fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                  {t.year}
                </div>
                <div style={{ color: COLORS.white, fontWeight: 600, fontSize: 14, marginBottom: "0.5rem" }}>{t.title}</div>
                <div style={{ color: COLORS.slate, fontSize: 13, lineHeight: 1.7 }}>{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media (max-width: 640px) {
        section[data-timeline] .timeline-item { flex-direction: column !important; }
      }`}</style>
    </section>
  );
}

// ─── Certifications Section ──────────────────────────────────────────────────
function CertificationsSection() {
  const [ref, inView] = useInView();

  return (
    <section ref={ref} style={{ background: COLORS.charcoal, padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "0.75rem" }}>Compliance</div>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: COLORS.white, fontWeight: 400 }}>
            Internationally Certified
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
          {CERTIFICATIONS.map((c, i) => (
            <div key={c.name} style={{
              background: COLORS.obsidian, borderRadius: 8, padding: "1.5rem",
              border: "1px solid rgba(255,255,255,0.05)", textAlign: "center",
              opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(20px)",
              transition: `all 0.5s ease ${i * 0.06}s`,
            }}>
              <div style={{ fontSize: 28, marginBottom: "0.75rem" }}>{c.icon}</div>
              <div style={{ color: COLORS.gold, fontWeight: 800, fontSize: 13, letterSpacing: 1, marginBottom: 4 }}>{c.name}</div>
              <div style={{ color: COLORS.slate, fontSize: 11, lineHeight: 1.5 }}>{c.full}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", company: "", interest: "General Inquiry", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [ref, inView] = useInView();

  const handleSubmit = () => {
    if (form.name && form.email) setSubmitted(true);
  };

  return (
    <section ref={ref} style={{ background: COLORS.obsidian, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "4rem", alignItems: "start" }}>
          {/* Info */}
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateX(-20px)", transition: "all 0.7s ease" }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>Contact</div>
            <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(2rem, 3vw, 2.5rem)", color: COLORS.white, fontWeight: 400, marginBottom: "1.5rem" }}>
              Let's Build<br /><span style={{ color: COLORS.gold, fontStyle: "italic" }}>Together</span>
            </h2>
            <p style={{ color: COLORS.slate, fontSize: 13, lineHeight: 1.9, marginBottom: "2.5rem" }}>
              Whether you're a global fashion brand seeking a reliable manufacturing partner, or an investor exploring opportunities — we're ready to talk.
            </p>

            {[
              { icon: "📍", label: "Address", val: "123 Industrial Zone, Gazipur, Dhaka-1700, Bangladesh" },
              { icon: "📞", label: "Phone", val: "+880 2 1234 5678" },
              { icon: "✉️", label: "Email", val: "inquiry@magpiegroup.com" },
              { icon: "⏰", label: "Hours", val: "Sun–Thu, 9:00 AM – 6:00 PM BST" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem" }}>
                <div style={{ fontSize: 18, width: 28, flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ color: COLORS.gold, fontSize: 10, letterSpacing: 2, fontWeight: 700, textTransform: "uppercase", marginBottom: 3 }}>{item.label}</div>
                  <div style={{ color: COLORS.white, fontSize: 13 }}>{item.val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div style={{
            background: COLORS.charcoal, borderRadius: 12, padding: "2.5rem",
            border: "1px solid rgba(255,255,255,0.06)",
            opacity: inView ? 1 : 0, transform: inView ? "none" : "translateX(20px)",
            transition: "all 0.7s ease 0.15s",
          }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "3rem 0" }}>
                <div style={{ fontSize: 56, marginBottom: "1rem" }}>✅</div>
                <div style={{ color: COLORS.gold, fontFamily: "'Georgia', serif", fontSize: "1.5rem", marginBottom: "0.5rem" }}>Message Received</div>
                <div style={{ color: COLORS.slate, fontSize: 13 }}>Our team will reach out within 24 hours.</div>
                <button onClick={() => setSubmitted(false)} style={{
                  marginTop: "1.5rem", background: "transparent", border: `1px solid ${COLORS.gold}`,
                  borderRadius: 4, padding: "10px 24px", color: COLORS.gold, cursor: "pointer", fontSize: 12,
                }}>Send Another</button>
              </div>
            ) : (
              <>
                <h3 style={{ color: COLORS.white, fontFamily: "'Georgia', serif", fontSize: "1.3rem", fontWeight: 400, marginBottom: "2rem" }}>
                  Send an Inquiry
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  {["name", "email"].map(field => (
                    <div key={field}>
                      <label style={{ color: COLORS.slate, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 6 }}>
                        {field.charAt(0).toUpperCase() + field.slice(1)} *
                      </label>
                      <input type={field === "email" ? "email" : "text"} value={form[field]}
                        onChange={e => setForm({ ...form, [field]: e.target.value })}
                        style={{
                          width: "100%", background: COLORS.obsidian, border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: 6, padding: "12px 14px", color: COLORS.white, fontSize: 13, outline: "none",
                          fontFamily: "inherit",
                        }} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ color: COLORS.slate, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Company</label>
                  <input type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                    style={{ width: "100%", background: COLORS.obsidian, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "12px 14px", color: COLORS.white, fontSize: 13, outline: "none", fontFamily: "inherit" }} />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ color: COLORS.slate, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Interest</label>
                  <select value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })}
                    style={{ width: "100%", background: COLORS.obsidian, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "12px 14px", color: COLORS.white, fontSize: 13, outline: "none", fontFamily: "inherit" }}>
                    {["General Inquiry", "Sourcing Partnership", "Composite Textile", "Knit Wear", "Sweater Division", "Investment"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ color: COLORS.slate, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 6 }}>Message</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={4}
                    style={{ width: "100%", background: COLORS.obsidian, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "12px 14px", color: COLORS.white, fontSize: 13, outline: "none", resize: "vertical", fontFamily: "inherit" }} />
                </div>
                <button onClick={handleSubmit} style={{
                  width: "100%", background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`,
                  border: "none", borderRadius: 6, padding: "14px", color: COLORS.obsidian,
                  fontSize: 12, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer",
                }}>Submit Inquiry</button>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 768px) { section > div > div { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────
function Footer({ setActivePage }) {
  return (
    <footer style={{ background: "#050709", borderTop: `1px solid rgba(201,169,110,0.1)`, padding: "4rem 2rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
              <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: COLORS.obsidian }}>M</div>
              <div>
                <div style={{ color: COLORS.white, fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 15, letterSpacing: 1.5 }}>MAGPIE GROUP</div>
                <div style={{ color: COLORS.gold, fontSize: 8, letterSpacing: 3, fontWeight: 500 }}>BANGLADESH</div>
              </div>
            </div>
            <p style={{ color: COLORS.slate, fontSize: 12, lineHeight: 1.8, maxWidth: 280 }}>
              A leading textile manufacturing conglomerate committed to quality, sustainability, and global excellence since 1998.
            </p>
          </div>

          {[
            { title: "Group", links: ["Home", "About", "Sustainability", "Buyers", "Contact"] },
            { title: "Companies", links: SISTER_CONCERNS.map(s => s.shortName) },
            { title: "Connect", links: ["LinkedIn", "Industry News", "CSR Report", "Careers"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ color: COLORS.gold, fontSize: 10, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1.25rem" }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} onClick={() => setActivePage(l)} style={{ color: COLORS.slate, fontSize: 12, marginBottom: "0.6rem", cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = COLORS.gold}
                  onMouseLeave={e => e.currentTarget.style.color = COLORS.slate}>{l}</div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ color: COLORS.slate, fontSize: 11 }}>© 2024 Magpie Group. All rights reserved.</div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map(l => (
              <span key={l} style={{ color: COLORS.slate, fontSize: 11, cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 768px) { footer > div > div:first-child { grid-template-columns: 1fr !important; } }`}</style>
    </footer>
  );
}

// ─── About Page ───────────────────────────────────────────────────────────────
function AboutPage() {
  const [ref, inView] = useInView();
  return (
    <div style={{ background: COLORS.obsidian, minHeight: "100vh", paddingTop: 72 }}>
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${COLORS.charcoal}, ${COLORS.obsidian})`, padding: "6rem 2rem 5rem", borderBottom: `1px solid rgba(201,169,110,0.1)` }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>Our Story</div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", color: COLORS.white, fontWeight: 400, marginBottom: "1.5rem" }}>
            Forged in Bangladesh,<br /><span style={{ color: COLORS.gold, fontStyle: "italic" }}>Trusted Worldwide</span>
          </h1>
          <p style={{ color: COLORS.slate, fontSize: 16, lineHeight: 1.9, maxWidth: 650, margin: "0 auto" }}>
            Founded in 1998 by visionary entrepreneurs, Magpie Group has grown from a single factory into a vertically integrated textile powerhouse employing over 10,000 skilled workers across three state-of-the-art facilities.
          </p>
        </div>
      </div>

      {/* Mission / Vision */}
      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
          {[
            { icon: "🎯", title: "Our Mission", body: "To deliver world-class apparel manufacturing solutions that exceed global quality standards while championing the welfare of our workers and the sustainability of our planet." },
            { icon: "🌍", title: "Our Vision", body: "To be South Asia's most trusted and innovative textile group — recognized not just for production excellence, but for the positive impact we create for communities and ecosystems." },
            { icon: "💎", title: "Our Values", body: "Integrity in every stitch. Innovation in every process. Inclusivity in every workplace. These are not aspirations — they are the operational principles that drive every decision at Magpie." },
          ].map((item, i) => (
            <div key={item.title} style={{
              background: COLORS.charcoal, borderRadius: 12, padding: "2rem",
              border: `1px solid rgba(201,169,110,0.08)`,
              opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)",
              transition: `all 0.6s ease ${i * 0.15}s`,
            }}>
              <div style={{ fontSize: 36, marginBottom: "1rem" }}>{item.icon}</div>
              <h3 style={{ color: COLORS.gold, fontFamily: "'Georgia', serif", fontSize: "1.2rem", fontWeight: 400, marginBottom: "0.75rem" }}>{item.title}</h3>
              <p style={{ color: COLORS.slate, fontSize: 13, lineHeight: 1.8 }}>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Sister Concern Page ─────────────────────────────────────────────────────
function SisterConcernPage({ concern, setActivePage }) {
  const [tab, setTab] = useState("overview");
  const [ref, inView] = useInView();

  const tabs = ["overview", "factory", "products", "machinery", "sustainability", "buyers"];

  return (
    <div style={{ background: COLORS.obsidian, minHeight: "100vh", paddingTop: 72 }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${concern.color}cc, ${COLORS.obsidian})`,
        padding: "5rem 2rem", borderBottom: `1px solid ${concern.accent}33`,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <button onClick={() => setActivePage("Sister Concerns")} style={{
            background: "transparent", border: `1px solid rgba(255,255,255,0.15)`, borderRadius: 4,
            padding: "8px 16px", color: COLORS.slate, fontSize: 11, cursor: "pointer", marginBottom: "2rem",
            letterSpacing: 1,
          }}>← Back to Group</button>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "2rem", flexWrap: "wrap" }}>
            <div style={{ fontSize: 56 }}>{concern.icon}</div>
            <div>
              <div style={{ color: concern.accent, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Magpie Group · Sister Concern
              </div>
              <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: COLORS.white, fontWeight: 400, marginBottom: "1rem" }}>
                {concern.fullName}
              </h1>
              <p style={{ color: COLORS.slate, fontSize: 15, maxWidth: 600, lineHeight: 1.8, marginBottom: "2rem" }}>
                {concern.tagline} — delivering premium {concern.products.toLowerCase()} to the world's leading fashion brands with precision, compliance, and care.
              </p>
              <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
                {[{ l: "Annual Capacity", v: concern.capacity }, { l: "Workforce", v: concern.workers.toLocaleString() + "+" }, { l: "Est.", v: concern.established }].map(s => (
                  <div key={s.l}>
                    <div style={{ color: concern.accent, fontFamily: "'Georgia', serif", fontSize: "1.5rem", fontWeight: 700 }}>{s.v}</div>
                    <div style={{ color: COLORS.slate, fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ background: COLORS.charcoal, borderBottom: `1px solid rgba(255,255,255,0.06)`, padding: "0 2rem", overflowX: "auto" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 0 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              background: "none", border: "none", cursor: "pointer", padding: "1.1rem 1.25rem",
              color: tab === t ? concern.accent : COLORS.slate,
              fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase",
              borderBottom: tab === t ? `2px solid ${concern.accent}` : "2px solid transparent",
              transition: "all 0.2s", whiteSpace: "nowrap",
            }}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div ref={ref} style={{ maxWidth: 1100, margin: "0 auto", padding: "4rem 2rem" }}>
        {tab === "overview" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
            {[
              { title: "Core Products", body: concern.products, icon: "📦" },
              { title: "Quality Standards", body: "ISO 9001:2015 certified with in-house testing laboratory and AQL inspection protocols.", icon: "✅" },
              { title: "Lead Time", body: "45–60 days standard production cycle. Rush programs available for strategic buyers.", icon: "⏱️" },
              { title: "Minimum Order", body: "3,000 pcs per style. Seasonal programs with lower MOQ available.", icon: "📊" },
              { title: "R&D Capability", body: "In-house design studio with 12 pattern makers and a proto sample team.", icon: "🎨" },
              { title: "Compliance", body: "Full BSCI, SEDEX, ACCORD, and buyer-specific compliance programs maintained.", icon: "🛡️" },
            ].map((c, i) => (
              <div key={c.title} style={{
                background: COLORS.charcoal, borderRadius: 10, padding: "1.5rem",
                border: "1px solid rgba(255,255,255,0.05)",
                opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(20px)",
                transition: `all 0.5s ease ${i * 0.07}s`,
              }}>
                <div style={{ fontSize: 28, marginBottom: "0.75rem" }}>{c.icon}</div>
                <div style={{ color: concern.accent, fontWeight: 700, fontSize: 12, letterSpacing: 1, marginBottom: 6 }}>{c.title}</div>
                <div style={{ color: COLORS.slate, fontSize: 12, lineHeight: 1.7 }}>{c.body}</div>
              </div>
            ))}
          </div>
        )}

        {tab === "factory" && (
          <div>
            <h2 style={{ fontFamily: "'Georgia', serif", color: COLORS.white, fontSize: "2rem", fontWeight: 400, marginBottom: "2rem" }}>
              World-Class Facility
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
              {[
                { label: "Floor Space", value: "180,000 sq ft", icon: "🏗️" },
                { label: "Production Lines", value: "24 Lines", icon: "⚙️" },
                { label: "Daily Output", value: "35,000 pcs", icon: "📈" },
                { label: "Shifts", value: "2 Shifts", icon: "🕐" },
                { label: "QC Checkpoints", value: "7 Stages", icon: "🔍" },
                { label: "ETP Capacity", value: "2000 m³/day", icon: "💧" },
              ].map(s => (
                <div key={s.label} style={{ background: COLORS.charcoal, borderRadius: 10, padding: "1.5rem", textAlign: "center", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ fontSize: 32, marginBottom: "0.75rem" }}>{s.icon}</div>
                  <div style={{ color: COLORS.gold, fontFamily: "'Georgia', serif", fontSize: "1.3rem", fontWeight: 700 }}>{s.value}</div>
                  <div style={{ color: COLORS.slate, fontSize: 11, marginTop: 4, letterSpacing: 1 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(tab === "products" || tab === "machinery" || tab === "sustainability" || tab === "buyers") && (
          <div style={{ textAlign: "center", padding: "3rem 0" }}>
            <div style={{ fontSize: 48, marginBottom: "1rem" }}>
              {tab === "products" ? "📦" : tab === "machinery" ? "⚙️" : tab === "sustainability" ? "🌿" : "🌍"}
            </div>
            <h3 style={{ fontFamily: "'Georgia', serif", color: COLORS.white, fontSize: "1.8rem", fontWeight: 400, marginBottom: "1rem" }}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Section
            </h3>
            <p style={{ color: COLORS.slate, maxWidth: 500, margin: "0 auto", lineHeight: 1.8, fontSize: 14 }}>
              This section contains detailed {tab} information for {concern.shortName}. In the full Next.js build, this renders dynamic CMS content including product galleries, machinery specifications, sustainability KPIs, and buyer portfolio.
            </p>
            <button onClick={() => setTab("overview")} style={{
              marginTop: "2rem", background: `linear-gradient(135deg, ${concern.accent}, ${concern.color})`,
              border: "none", borderRadius: 6, padding: "12px 28px", color: COLORS.white,
              cursor: "pointer", fontSize: 12, fontWeight: 700, letterSpacing: 1,
            }}>← Back to Overview</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Home Page Assembly ───────────────────────────────────────────────────────
function HomePage({ setActivePage }) {
  return (
    <>
      <HeroSection setActivePage={setActivePage} />
      <SisterGateway setActivePage={setActivePage} />
      <SustainabilitySection />
      <BuyersSection />
      <TimelineSection />
      <CertificationsSection />
      <ContactSection />
    </>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function MagpieGroupApp() {
  const [activePage, setActivePage] = useState("Home");

  const handleSetPage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    if (activePage === "Home") return <HomePage setActivePage={handleSetPage} />;
    if (activePage === "About") return <AboutPage />;
    if (activePage === "Sustainability") return (
      <div style={{ background: COLORS.obsidian, minHeight: "100vh", paddingTop: 72 }}>
        <div style={{ padding: "5rem 2rem", textAlign: "center" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>ESG</div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "3rem", color: COLORS.white, fontWeight: 400, marginBottom: "1.5rem" }}>Sustainability</h1>
        </div>
        <SustainabilitySection />
        <CertificationsSection />
      </div>
    );
    if (activePage === "Buyers") return (
      <div style={{ background: COLORS.obsidian, minHeight: "100vh", paddingTop: 72 }}>
        <div style={{ padding: "5rem 2rem", textAlign: "center" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>Partners</div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "3rem", color: COLORS.white, fontWeight: 400, marginBottom: "1.5rem" }}>Our Buyers</h1>
        </div>
        <BuyersSection />
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
            {BUYERS.map(b => (
              <div key={b.name} style={{ background: COLORS.charcoal, borderRadius: 10, padding: "1.5rem", textAlign: "center", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ color: COLORS.white, fontWeight: 700, fontSize: 15 }}>{b.name}</div>
                <div style={{ color: COLORS.slate, fontSize: 11, marginTop: 4 }}>{b.region}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
    if (activePage === "Sister Concerns") return (
      <div style={{ background: COLORS.obsidian, minHeight: "100vh", paddingTop: 72 }}>
        <div style={{ padding: "5rem 2rem", textAlign: "center" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>Portfolio</div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "3rem", color: COLORS.white, fontWeight: 400, marginBottom: "1.5rem" }}>Sister Concerns</h1>
        </div>
        <SisterGateway setActivePage={handleSetPage} />
      </div>
    );
    if (activePage === "Contact") return (
      <div style={{ background: COLORS.obsidian, minHeight: "100vh", paddingTop: 72 }}>
        <div style={{ padding: "5rem 2rem", textAlign: "center" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, fontWeight: 700, textTransform: "uppercase", marginBottom: "1rem" }}>Reach Us</div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "3rem", color: COLORS.white, fontWeight: 400, marginBottom: "1.5rem" }}>Contact Us</h1>
        </div>
        <ContactSection />
      </div>
    );

    // Sister concern pages
    const concern = SISTER_CONCERNS.find(s => s.id === activePage);
    if (concern) return <SisterConcernPage concern={concern} setActivePage={handleSetPage} />;

    return <HomePage setActivePage={handleSetPage} />;
  };

  return (
    <div style={{ background: COLORS.obsidian, minHeight: "100vh" }}>
      <Nav activePage={activePage} setActivePage={handleSetPage} />
      <main style={{ transition: "opacity 0.3s ease" }}>
        {renderPage()}
      </main>
      <Footer setActivePage={handleSetPage} />
    </div>
  );
}
