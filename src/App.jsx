import { useState } from "react";

const sections = [
  { id: "overview", label: "Overview", icon: "◈" },
  { id: "strategy", label: "Startup Strategy", icon: "⬡" },
  { id: "website", label: "Website & UX", icon: "◻" },
  { id: "features", label: "Core Features", icon: "◆" },
  { id: "trust", label: "Trust & Ethics", icon: "◉" },
  { id: "global", label: "Global Scale", icon: "◍" },
  { id: "tech", label: "Tech Stack", icon: "◈" },
  { id: "roadmap", label: "MVP Roadmap", icon: "▸" },
  { id: "design", label: "Design System", icon: "◇" },
];

const palette = {
  bg: "#08090D",
  surface: "#0F1117",
  card: "#14161E",
  border: "#1E2235",
  accent1: "#4DFFD2",   // electric mint
  accent2: "#7B6FFF",   // electric violet
  accent3: "#FF6B6B",   // warm red
  accent4: "#FFD166",   // gold
  text: "#E8EAF2",
  muted: "#6B7099",
  subtle: "#3A3F5C",
};

const styles = {
  app: {
    fontFamily: "'DM Mono', 'Fira Code', monospace",
    background: palette.bg,
    color: palette.text,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  topbar: {
    borderBottom: `1px solid ${palette.border}`,
    padding: "0 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "56px",
    position: "sticky",
    top: 0,
    background: "rgba(8,9,13,0.95)",
    backdropFilter: "blur(12px)",
    zIndex: 100,
  },
  logo: {
    fontSize: "1.1rem",
    fontWeight: 700,
    letterSpacing: "0.3em",
    color: palette.accent1,
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  logoTag: {
    fontSize: "0.55rem",
    letterSpacing: "0.15em",
    color: palette.muted,
    borderLeft: `1px solid ${palette.border}`,
    paddingLeft: "0.75rem",
    marginLeft: "0.25rem",
  },
  founder: {
    fontSize: "0.65rem",
    color: palette.muted,
    letterSpacing: "0.1em",
  },
  body: {
    display: "flex",
    flex: 1,
  },
  sidebar: {
    width: "220px",
    borderRight: `1px solid ${palette.border}`,
    padding: "1.5rem 0",
    position: "sticky",
    top: "56px",
    height: "calc(100vh - 56px)",
    overflowY: "auto",
    flexShrink: 0,
  },
  sidebarLabel: {
    fontSize: "0.55rem",
    letterSpacing: "0.2em",
    color: palette.muted,
    padding: "0 1.25rem",
    marginBottom: "0.75rem",
    textTransform: "uppercase",
  },
  navItem: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    padding: "0.6rem 1.25rem",
    fontSize: "0.72rem",
    letterSpacing: "0.08em",
    cursor: "pointer",
    color: active ? palette.accent1 : palette.muted,
    background: active ? "rgba(77,255,210,0.05)" : "transparent",
    borderLeft: active ? `2px solid ${palette.accent1}` : "2px solid transparent",
    transition: "all 0.15s ease",
  }),
  main: {
    flex: 1,
    padding: "2.5rem 3rem",
    maxWidth: "1000px",
    overflowY: "auto",
  },
  pageTitle: {
    fontSize: "0.6rem",
    letterSpacing: "0.25em",
    color: palette.accent1,
    textTransform: "uppercase",
    marginBottom: "0.5rem",
  },
  heading1: {
    fontSize: "2rem",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    color: palette.text,
    marginBottom: "0.5rem",
    lineHeight: 1.2,
  },
  heading2: {
    fontSize: "1rem",
    fontWeight: 600,
    letterSpacing: "0.05em",
    color: palette.accent2,
    marginBottom: "1.5rem",
    marginTop: "2rem",
    textTransform: "uppercase",
    borderBottom: `1px solid ${palette.border}`,
    paddingBottom: "0.5rem",
  },
  heading3: {
    fontSize: "0.8rem",
    fontWeight: 600,
    color: palette.accent1,
    letterSpacing: "0.08em",
    marginBottom: "0.5rem",
    marginTop: "1.25rem",
  },
  p: {
    fontSize: "0.8rem",
    lineHeight: 1.85,
    color: "#A8AABF",
    marginBottom: "1rem",
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1rem",
    marginBottom: "1rem",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "1rem",
    marginBottom: "1rem",
  },
  card: {
    background: palette.card,
    border: `1px solid ${palette.border}`,
    borderRadius: "8px",
    padding: "1.25rem",
  },
  cardAccent: (color) => ({
    background: palette.card,
    border: `1px solid ${palette.border}`,
    borderTop: `2px solid ${color}`,
    borderRadius: "8px",
    padding: "1.25rem",
  }),
  tag: (color) => ({
    display: "inline-block",
    fontSize: "0.6rem",
    padding: "0.2rem 0.6rem",
    borderRadius: "3px",
    background: `${color}18`,
    color: color,
    border: `1px solid ${color}30`,
    letterSpacing: "0.1em",
    marginRight: "0.4rem",
    marginBottom: "0.4rem",
  }),
  bigStat: {
    fontSize: "2.2rem",
    fontWeight: 700,
    fontFamily: "'Georgia', serif",
    color: palette.accent1,
    lineHeight: 1,
    marginBottom: "0.25rem",
  },
  statLabel: {
    fontSize: "0.62rem",
    color: palette.muted,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  bullet: {
    fontSize: "0.78rem",
    color: "#A8AABF",
    lineHeight: 1.9,
    paddingLeft: "0",
    listStyle: "none",
  },
  bulletItem: {
    display: "flex",
    gap: "0.6rem",
    alignItems: "flex-start",
    marginBottom: "0.25rem",
  },
  bulletDot: (color) => ({
    width: "5px",
    height: "5px",
    borderRadius: "50%",
    background: color || palette.accent1,
    marginTop: "0.5rem",
    flexShrink: 0,
  }),
  divider: {
    borderBottom: `1px solid ${palette.border}`,
    margin: "2rem 0",
  },
  quote: {
    borderLeft: `3px solid ${palette.accent1}`,
    paddingLeft: "1.25rem",
    margin: "1.5rem 0",
    fontStyle: "italic",
    fontSize: "0.9rem",
    color: palette.text,
    fontFamily: "'Georgia', serif",
    lineHeight: 1.7,
  },
  tier: (color) => ({
    background: palette.card,
    border: `1px solid ${color}40`,
    borderRadius: "8px",
    padding: "1.5rem",
    position: "relative",
    overflow: "hidden",
  }),
  tierGlow: (color) => ({
    position: "absolute",
    top: 0,
    right: 0,
    width: "80px",
    height: "80px",
    background: `radial-gradient(circle, ${color}25 0%, transparent 70%)`,
    pointerEvents: "none",
  }),
  phaseBadge: (color) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    fontSize: "0.6rem",
    letterSpacing: "0.15em",
    color: color,
    background: `${color}12`,
    border: `1px solid ${color}30`,
    borderRadius: "3px",
    padding: "0.2rem 0.6rem",
    marginBottom: "0.75rem",
  }),
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "0.74rem",
    marginBottom: "1rem",
  },
  th: {
    textAlign: "left",
    padding: "0.6rem 0.75rem",
    background: palette.surface,
    color: palette.muted,
    fontSize: "0.6rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    borderBottom: `1px solid ${palette.border}`,
  },
  td: {
    padding: "0.6rem 0.75rem",
    borderBottom: `1px solid ${palette.border}`,
    color: "#A8AABF",
    verticalAlign: "top",
  },
  colorSwatch: (color) => ({
    display: "inline-block",
    width: "32px",
    height: "32px",
    borderRadius: "4px",
    background: color,
    border: `1px solid ${palette.border}`,
    verticalAlign: "middle",
    marginRight: "0.5rem",
  }),
};

function Bullets({ items, color }) {
  return (
    <ul style={styles.bullet}>
      {items.map((item, i) => (
        <li key={i} style={styles.bulletItem}>
          <span style={styles.bulletDot(color)} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Card({ children, accent }) {
  return <div style={accent ? styles.cardAccent(accent) : styles.card}>{children}</div>;
}

function Tags({ tags, color }) {
  return (
    <div style={{ marginBottom: "0.75rem" }}>
      {tags.map((t, i) => (
        <span key={i} style={styles.tag(color || palette.accent1)}>{t}</span>
      ))}
    </div>
  );
}

// ─── SECTION CONTENT ────────────────────────────────────────────────────────

function OverviewSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Complete Blueprint · NEXA AI Platform</div>
      <h1 style={styles.heading1}>The Personal Operating<br />System for Human Progress.</h1>
      <div style={styles.quote}>
        "NEXA is not a chatbot. It is not a productivity tool. It is not a search engine. NEXA is the infrastructure through which a human being navigates their entire life — with intelligence, memory, clarity, and purpose."
        <div style={{ fontSize: "0.65rem", color: palette.muted, marginTop: "0.5rem", fontStyle: "normal" }}>— Ekundayo, Samuel Oluwasegun · Founder, NEXA</div>
      </div>

      <div style={styles.grid3}>
        {[
          { v: "$4.7T", l: "Global Productivity Market" },
          { v: "5.3B", l: "Target Addressable Users" },
          { v: "8 Pillars", l: "Life Domains Covered" },
        ].map((s, i) => (
          <Card key={i}>
            <div style={styles.bigStat}>{s.v}</div>
            <div style={styles.statLabel}>{s.l}</div>
          </Card>
        ))}
      </div>

      <h2 style={styles.heading2}>What is NEXA?</h2>
      <p style={styles.p}>
        NEXA is a revolutionary AI-powered Life Operating System — a unified digital infrastructure that acts simultaneously as personal strategist, productivity operator, emotional clarity coach, career accelerator, financial survival planner, memory system, educational mentor, and opportunity finder.
      </p>
      <p style={styles.p}>
        Where ChatGPT answers questions and Notion organizes notes, NEXA executes on your life. It remembers who you are, tracks where you're going, and actively works to close the gap between your current reality and your highest potential — every single day.
      </p>

      <h2 style={styles.heading2}>The 8 Life Domains</h2>
      <div style={styles.grid2}>
        {[
          { d: "Mind & Clarity", c: palette.accent1, desc: "Emotional intelligence, decision support, mental wellness" },
          { d: "Goals & Execution", c: palette.accent2, desc: "Strategic planning, habit loops, accountability engine" },
          { d: "Career & Work", c: "#FF9F43", desc: "Career roadmap, skill building, opportunity matching" },
          { d: "Finance", c: "#26de81", desc: "Budgeting, survival planning, wealth building" },
          { d: "Learning", c: "#45aaf2", desc: "Personalized education, mentorship, skill acceleration" },
          { d: "Opportunities", c: "#fd9644", desc: "Jobs, grants, clients, gigs — surfaced daily" },
          { d: "Memory", c: "#a55eea", desc: "Personal memory vault, life archive, context engine" },
          { d: "Community", c: palette.accent3, desc: "Accountability groups, masterminds, peer learning" },
        ].map((item, i) => (
          <Card key={i} accent={item.c}>
            <div style={{ fontSize: "0.8rem", fontWeight: 600, color: item.c, marginBottom: "0.3rem" }}>{item.d}</div>
            <div style={{ fontSize: "0.72rem", color: palette.muted }}>{item.desc}</div>
          </Card>
        ))}
      </div>

      <h2 style={styles.heading2}>Positioning Statement</h2>
      <div style={{ ...styles.card, borderColor: palette.accent1 + "40" }}>
        <div style={{ fontSize: "1.1rem", fontFamily: "'Georgia', serif", color: palette.text, lineHeight: 1.7 }}>
          NEXA is the world's first AI Life Operating System — built for the 5 billion people who have ambitions, responsibilities, and dreams, but lack the infrastructure to execute on them consistently.
        </div>
      </div>
    </div>
  );
}

function StrategySection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 1 · Startup Strategy</div>
      <h1 style={styles.heading1}>Blueprint for a<br />Billion-Dollar Category.</h1>

      <h2 style={styles.heading2}>1. Core Mission</h2>
      <p style={styles.p}>To become the world's most trusted AI platform for human advancement — giving every person on earth the infrastructure to think clearly, plan intelligently, execute consistently, and live with purpose.</p>

      <h2 style={styles.heading2}>2. Competitive Moat</h2>
      <div style={styles.grid2}>
        {[
          { title: "Persistent Memory", desc: "Unlike all competitors, NEXA remembers you across every session — your goals, failures, breakthroughs, context. This creates irreplaceable lock-in.", c: palette.accent1 },
          { title: "Life-Domain Breadth", desc: "No platform covers all 8 life domains with depth. NEXA is the only system that integrates career + finance + wellness + learning + memory into one coherent OS.", c: palette.accent2 },
          { title: "Execution Engine", desc: "NEXA doesn't just advise. It creates plans, breaks them into daily steps, sends nudges, tracks completion, and iterates. It closes the intention-action gap.", c: "#FF9F43" },
          { title: "Underserved-First", desc: "NEXA is built for emerging markets, informal workers, and underserved populations — a whitespace no Silicon Valley company is seriously targeting.", c: "#26de81" },
          { title: "Emotional Intelligence", desc: "NEXA is the only AI that integrates emotional state into all decisions — mood-aware responses, gentle accountability, trauma-informed design.", c: "#45aaf2" },
          { title: "Trust Architecture", desc: "Radical privacy, user sovereignty, anti-manipulation design. Users trust NEXA more than any other AI because NEXA proves it, structurally.", c: "#a55eea" },
        ].map((m, i) => (
          <Card key={i} accent={m.c}>
            <div style={{ fontSize: "0.78rem", fontWeight: 600, color: m.c, marginBottom: "0.4rem" }}>{m.title}</div>
            <div style={{ fontSize: "0.72rem", color: palette.muted, lineHeight: 1.7 }}>{m.desc}</div>
          </Card>
        ))}
      </div>

      <h2 style={styles.heading2}>3. Market Opportunity</h2>
      <div style={styles.grid3}>
        {[
          { v: "$240B", l: "AI Productivity Tools (2030E)" },
          { v: "$190B", l: "Mental Wellness Apps (2030E)" },
          { v: "$460B", l: "EdTech Market (2030E)" },
          { v: "2.1B", l: "Underserved Knowledge Workers" },
          { v: "1.3B", l: "Informal Economy Workers" },
          { v: "$4.7T", l: "Total Addressable Ecosystem" },
        ].map((s, i) => (
          <Card key={i}>
            <div style={{ fontSize: "1.6rem", fontWeight: 700, color: palette.accent1, fontFamily: "'Georgia', serif" }}>{s.v}</div>
            <div style={{ fontSize: "0.6rem", color: palette.muted, letterSpacing: "0.08em", marginTop: "0.2rem" }}>{s.l}</div>
          </Card>
        ))}
      </div>

      <h2 style={styles.heading2}>4. Customer Segments</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Segment</th>
            <th style={styles.th}>Size</th>
            <th style={styles.th}>Primary Pain</th>
            <th style={styles.th}>NEXA Value</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Ambitious Professionals", "800M", "No time, no direction", "AI Chief of Staff"],
            ["Students & Learners", "1.2B", "No mentor, no roadmap", "AI Learning Mentor"],
            ["Freelancers & Creators", "400M", "Inconsistent income, chaos", "AI Business Partner"],
            ["Informal Workers", "1.3B", "No financial tools", "Financial Survival System"],
            ["Small Business Owners", "500M", "No resources, no strategy", "AI Business Co-founder"],
            ["Emerging Market Youth", "700M", "No opportunity visibility", "Opportunity Engine"],
          ].map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} style={{ ...styles.td, color: j === 0 ? palette.text : undefined }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={styles.heading2}>5. Revenue Model & Subscription Tiers</h2>
      <div style={styles.grid3}>
        {[
          {
            name: "NEXA Free", price: "$0", color: palette.muted,
            features: ["Basic AI chat", "3 active goals", "7-day memory", "Core life domains", "Limited daily insights"],
          },
          {
            name: "NEXA Pro", price: "$19/mo", color: palette.accent1,
            features: ["Unlimited AI access", "Persistent memory", "All 8 life domains", "Daily execution plans", "Career + Finance hubs", "Weekly life reports", "Priority AI model"],
          },
          {
            name: "NEXA Elite", price: "$49/mo", color: palette.accent4,
            features: ["Everything in Pro", "Voice assistant", "Advanced automation", "Business assistant", "API integrations", "White-glove onboarding", "Exclusive community"],
          },
        ].map((tier, i) => (
          <div key={i} style={styles.tier(tier.color)}>
            <div style={styles.tierGlow(tier.color)} />
            <div style={{ fontSize: "0.6rem", color: tier.color, letterSpacing: "0.15em", marginBottom: "0.25rem" }}>{tier.name.toUpperCase()}</div>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, fontFamily: "'Georgia', serif", color: palette.text, marginBottom: "1rem" }}>{tier.price}</div>
            <Bullets items={tier.features} color={tier.color} />
          </div>
        ))}
      </div>

      <h2 style={styles.heading2}>6. Additional Revenue Streams</h2>
      <div style={styles.grid2}>
        {[
          { s: "Enterprise / Teams", d: "$149–$499/seat/yr · Corporate productivity, HR integration, team goal alignment" },
          { s: "NEXA for Education", d: "$2–$8/student/mo · University & school licensing for learning acceleration" },
          { s: "NEXA for NGOs", d: "Subsidized access · Funded by development grants, unlocking emerging markets" },
          { s: "API & Developer Platform", d: "Per-call pricing · Allow builders to embed NEXA memory + intelligence" },
          { s: "Opportunity Marketplace", d: "Commission-based · Job listings, grant matching, client marketplace" },
          { s: "Coaching Marketplace", d: "10–20% take rate · Human + AI coaching session booking" },
        ].map((r, i) => (
          <Card key={i}>
            <div style={{ fontSize: "0.76rem", color: palette.accent2, fontWeight: 600, marginBottom: "0.3rem" }}>{r.s}</div>
            <div style={{ fontSize: "0.7rem", color: palette.muted }}>{r.d}</div>
          </Card>
        ))}
      </div>

      <h2 style={styles.heading2}>7. Psychological Retention Systems</h2>
      <Bullets color={palette.accent2} items={[
        "Progress Identity: NEXA shows users a visual 'Life Score' that rises with engagement — users become emotionally invested in not losing streaks",
        "Memory Anchoring: Because NEXA remembers your journey, leaving NEXA means losing your personal history — the ultimate switching cost",
        "Habit Loop Architecture: Variable-reward daily check-ins create dopamine-driven return behavior (Nir Eyal's Hook model, implemented ethically)",
        "Milestone Celebration Engine: Major life wins celebrated with premium animations, shareable cards, and community acknowledgment",
        "Weekly Life Reports: Sunday evening reports create a ritual of reflection — users come back to read their progress narrative",
        "Accountability Social Layer: Optional accountability partners and cohort groups create social obligation to stay consistent",
        "The 'NEXA Score': A single number (0–1000) summarizing life health — universally compelling, deeply personal",
      ]} />

      <h2 style={styles.heading2}>8. Viral Growth Loops</h2>
      <div style={styles.grid2}>
        {[
          { loop: "Share Your Win", desc: "When NEXA helps you achieve a milestone, it generates a beautiful, shareable achievement card — organic social proof" },
          { loop: "Invite for Memory Sync", desc: "Share a goal or project with a collaborator — they need NEXA to see it. Natural K-factor loop." },
          { loop: "Life Report Sharing", desc: "Monthly life summary reports are shareable — 'Here's how I spent October' goes viral on X and LinkedIn" },
          { loop: "Cohort Challenges", desc: "30-day community challenges (30 Days to Financial Clarity) spread organically via community pride" },
        ].map((l, i) => (
          <Card key={i} accent={palette.accent1}>
            <div style={{ fontSize: "0.75rem", color: palette.accent1, fontWeight: 600, marginBottom: "0.3rem" }}>{l.loop}</div>
            <div style={{ fontSize: "0.7rem", color: palette.muted }}>{l.desc}</div>
          </Card>
        ))}
      </div>

      <h2 style={styles.heading2}>9. Investor Positioning</h2>
      <p style={styles.p}>NEXA is positioned at the intersection of four of the largest, fastest-growing markets in technology: AI assistants, productivity software, mental wellness, and emerging market fintech. The platform's persistent memory architecture creates defensible data moats within 18 months of user adoption. With a bottom-up global rollout strategy targeting 5.3 billion underserved potential users, NEXA represents a category-defining opportunity analogous to what Salesforce was to CRM or Notion to knowledge management — but with a 10x larger addressable market.</p>
      <Tags tags={["Series Seed: $3–5M", "Series A: $20–40M", "Category: AI Infrastructure", "Comparable: Notion @ $10B", "NEXA Target: $5B by Year 7"]} color={palette.accent4} />

      <h2 style={styles.heading2}>10. Critical Risks to Avoid</h2>
      <Bullets color={palette.accent3} items={[
        "Feature Bloat Trap: Building too many features before any are exceptional. NEXA must nail memory + execution engine before expanding.",
        "Trust Violation: One privacy breach or manipulative dark pattern destroys the entire trust-based moat. Security must be obsessive from Day 1.",
        "Platform Dependency: Over-relying on OpenAI/Anthropic APIs creates existential pricing and availability risk. Multi-model strategy is essential.",
        "Ignoring Offline-First: Emerging market users have poor connectivity. A full online-only experience loses 2 billion potential users.",
        "Generic Positioning: If NEXA cannot articulate its difference from ChatGPT in 10 seconds, it will fail in acquisition. Category clarity is survival.",
        "Premature Enterprise Focus: Enterprise sales cycles kill early-stage startups. Consumer-first, enterprise-second — always.",
      ]} />
    </div>
  );
}

function WebsiteSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 2 · Website & Platform Architecture</div>
      <h1 style={styles.heading1}>Infrastructure of<br />a World-Class Product.</h1>

      <h2 style={styles.heading2}>Homepage Architecture</h2>

      <h3 style={styles.heading3}>Hero Section</h3>
      <div style={styles.card}>
        <div style={{ fontSize: "0.7rem", color: palette.muted, lineHeight: 2 }}>
          <div>• <span style={{ color: palette.accent1 }}>Headline:</span> "Your AI Life Operating System" — large, serif, bold, with animated typewriter cycling: <em>Think Clearly / Plan Intelligently / Execute Consistently</em></div>
          <div>• <span style={{ color: palette.accent1 }}>Sub-headline:</span> "NEXA is the AI that doesn't just answer your questions — it helps you build your life."</div>
          <div>• <span style={{ color: palette.accent1 }}>CTA:</span> Primary: "Start Free" | Secondary: "See How It Works" (30-sec demo video)</div>
          <div>• <span style={{ color: palette.accent1 }}>Background:</span> Slow-moving neural mesh animation, deep navy-to-black gradient, subtle particle system</div>
          <div>• <span style={{ color: palette.accent1 }}>Social Proof:</span> "Join 47,000 people building better lives with NEXA" + avatar stack with 5-star rating</div>
          <div>• <span style={{ color: palette.accent1 }}>Trust Strip:</span> "Privacy-first · No data sold · You own your memory"</div>
        </div>
      </div>

      <h3 style={styles.heading3}>Page Sections (Top → Bottom)</h3>
      <table style={styles.table}>
        <thead><tr><th style={styles.th}>#</th><th style={styles.th}>Section</th><th style={styles.th}>Purpose</th><th style={styles.th}>Conversion Goal</th></tr></thead>
        <tbody>
          {[
            ["1", "Hero + CTA", "Hook + first impression", "Waitlist / Signup"],
            ["2", "Problem Statement", "'You're overwhelmed. Life is complex. You deserve infrastructure.'", "Emotional resonance"],
            ["3", "The 8 Life Domains", "Feature overview with icons + micro-animations", "Product understanding"],
            ["4", "Demo / Product Walkthrough", "Interactive product preview or video", "Intent validation"],
            ["5", "Founder Story", "Ekundayo's story — humanizes the mission", "Trust + relatability"],
            ["6", "Social Proof", "Testimonials, press mentions, user wins", "Credibility"],
            ["7", "Pricing", "3-tier simple pricing, annual toggle", "Conversion"],
            ["8", "Global Mission", "'Built for the world. Not just Silicon Valley.'", "Brand differentiation"],
            ["9", "Final CTA", "Waitlist with email capture + personalization Q", "Lead capture"],
            ["10", "Footer", "Trust links, privacy, social, language selector", "SEO + compliance"],
          ].map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={styles.td}>{cell}</td>)}</tr>)}
        </tbody>
      </table>

      <h2 style={styles.heading2}>Main Dashboard Architecture</h2>

      <h3 style={styles.heading3}>Layout Structure</h3>
      <div style={styles.card}>
        <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "1rem" }}>
          <div>
            <div style={{ fontSize: "0.6rem", color: palette.accent2, letterSpacing: "0.15em", marginBottom: "0.5rem" }}>LEFT SIDEBAR</div>
            {["◈ NEXA Logo", "─── MAIN", "⬡ Home", "◆ Ask NEXA", "▸ My Dashboard", "─── LIFE", "○ Goals", "✓ Tasks", "◎ Career", "◈ Finance", "♡ Wellness", "◻ Learning", "◇ Opportunities", "─── TOOLS", "⊞ Memory Vault", "⚡ AI Tools", "◉ Reports", "─── ACCOUNT", "◍ Community", "⚙ Settings", "★ Premium", "◌ Support"].map((item, i) => (
              <div key={i} style={{ fontSize: "0.65rem", color: item.startsWith("───") ? palette.subtle : palette.muted, padding: "0.2rem 0", borderLeft: item.startsWith("◆") ? `2px solid ${palette.accent1}` : "2px solid transparent", paddingLeft: "0.5rem" }}>{item}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: "0.6rem", color: palette.accent2, letterSpacing: "0.15em", marginBottom: "0.5rem" }}>MAIN WORKSPACE</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              {[
                { label: "NEXA Score", val: "847", sub: "+23 this week", c: palette.accent1 },
                { label: "Active Goals", val: "5/7", sub: "2 on track", c: palette.accent2 },
                { label: "Today's Tasks", val: "4/11", sub: "Done · 7 remaining", c: "#FF9F43" },
                { label: "Financial Health", val: "62%", sub: "↑ from 54%", c: "#26de81" },
              ].map((w, i) => (
                <div key={i} style={{ background: palette.bg, border: `1px solid ${palette.border}`, borderTop: `2px solid ${w.c}`, padding: "0.75rem", borderRadius: "6px" }}>
                  <div style={{ fontSize: "0.55rem", color: palette.muted, letterSpacing: "0.12em", marginBottom: "0.2rem" }}>{w.label}</div>
                  <div style={{ fontSize: "1.4rem", fontWeight: 700, color: w.c, fontFamily: "'Georgia', serif" }}>{w.val}</div>
                  <div style={{ fontSize: "0.6rem", color: palette.subtle }}>{w.sub}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "0.5rem", background: palette.bg, border: `1px solid ${palette.border}`, padding: "0.75rem", borderRadius: "6px", fontSize: "0.7rem" }}>
              <div style={{ color: palette.muted, fontSize: "0.55rem", marginBottom: "0.4rem" }}>ASK NEXA · AI CONVERSATION CENTER</div>
              <div style={{ color: palette.text }}>Good morning. You have 3 goals due this week and your financial health score dropped 4 points. Want to work on that first?</div>
            </div>
          </div>
        </div>
      </div>

      <h2 style={styles.heading2}>Settings Architecture</h2>
      <div style={styles.grid2}>
        {[
          { cat: "Profile & Identity", items: ["Display name & bio", "Avatar / photo", "NEXA personality mode", "Language & locale", "Time zone"] },
          { cat: "AI & Memory", items: ["Memory permissions", "What NEXA remembers", "Memory export / delete", "Conversation history", "AI response style"] },
          { cat: "Privacy & Security", items: ["Data encryption status", "Two-factor auth", "Active sessions", "Data export (GDPR)", "Account deletion"] },
          { cat: "Notifications", items: ["Daily check-in time", "Goal nudge frequency", "Weekly report delivery", "Emotional check-in schedule", "Push / email / SMS"] },
          { cat: "Integrations", items: ["Google Calendar sync", "Notion import", "Financial account link", "LinkedIn career sync", "Zapier / API key"] },
          { cat: "Billing", items: ["Current plan", "Usage meter", "Payment method", "Invoice history", "Upgrade / downgrade"] },
        ].map((s, i) => (
          <Card key={i}>
            <div style={{ fontSize: "0.72rem", color: palette.accent2, fontWeight: 600, marginBottom: "0.6rem" }}>{s.cat}</div>
            <Bullets items={s.items} color={palette.muted} />
          </Card>
        ))}
      </div>

      <h2 style={styles.heading2}>User Personalization Engine</h2>
      <Bullets color={palette.accent1} items={[
        "Weekly Life Report (every Sunday): Narrative summary of the week's progress across all 8 life domains, written in NEXA's voice",
        "NEXA Score Trend: Visual graph of life health over time — emotional momentum made visible",
        "Behavioral Pattern Detection: 'You're most productive on Tuesday mornings — I've scheduled deep work then'",
        "Habit Streak System: Visual flame streaks for daily habits with milestone rewards at 7/30/90/365 days",
        "AI Recommendations Engine: Personalized suggestions based on goals, past behavior, and emerging patterns",
        "Emotional Check-ins: 3x/week micro-surveys feed the emotional intelligence layer — NEXA adjusts tone accordingly",
        "Milestone Celebration: Premium animated celebrations for major life wins — shareable to social media",
        "Anniversary Insights: 'One year ago you set this goal. Here's how far you've come.'",
      ]} />
    </div>
  );
}

function FeaturesSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 3 · Core Features</div>
      <h1 style={styles.heading1}>The Feature Ecosystem<br />That Changes Lives.</h1>

      <h2 style={styles.heading2}>1. NEXA Memory System (Persistent AI Memory)</h2>
      <p style={styles.p}>NEXA's most defensible feature. Unlike every other AI that forgets you after each session, NEXA builds a rich, evolving model of who you are — your goals, your failures, your breakthroughs, your personality, your context — stored securely in a personal vector database that you own and control.</p>
      <div style={styles.grid2}>
        {[
          { f: "Core Memory", d: "Long-term storage of your identity, goals, life story, and key decisions" },
          { f: "Episodic Memory", d: "Remembers important conversations, commitments, and milestones" },
          { f: "Semantic Memory", d: "Understands your values, preferences, and communication style over time" },
          { f: "Working Memory", d: "Active context for current projects, tasks, and conversations" },
          { f: "Memory Vault", d: "Curated archive of your best moments, insights, and life chapters" },
          { f: "Memory Permissions", d: "Full user control — what NEXA knows, what it forgets, what it keeps" },
        ].map((f, i) => <Card key={i} accent={palette.accent1}><div style={{ fontSize: "0.75rem", color: palette.accent1, marginBottom: "0.3rem" }}>{f.f}</div><div style={{ fontSize: "0.7rem", color: palette.muted }}>{f.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>2. AI Life Strategist</h2>
      <p style={styles.p}>NEXA functions as a personal strategic advisor — asking Socratic questions to clarify your life vision, reverse-engineering goals into executable plans, identifying obstacles before they appear, and recalibrating when life changes. Think of it as having a world-class life coach available 24/7, who remembers everything you've told them.</p>
      <Bullets color={palette.accent2} items={[
        "Quarterly Life Review sessions — structured deep-dive with NEXA",
        "5-year reverse planning — work backward from your ideal life",
        "Obstacle pre-mortem — identify what could go wrong before it does",
        "Values clarification engine — discover what actually matters to you",
        "Decision framework library — NEXA applies the right framework to each decision type",
      ]} />

      <h2 style={styles.heading2}>3. Goal Execution Engine</h2>
      <p style={styles.p}>Goals without execution are wishes. NEXA's execution engine transforms goals into daily actions, tracks completion, learns from your patterns, and adjusts the plan when you fall behind — without judgment, but with persistent accountability.</p>
      <div style={styles.grid3}>
        {[
          { f: "Goal Decomposition", d: "Any goal → quarterly → monthly → weekly → daily micro-actions" },
          { f: "Smart Scheduling", d: "Places tasks in calendar based on your energy patterns and priorities" },
          { f: "Adaptive Recovery", d: "When you miss days, NEXA replans without shaming you" },
          { f: "Progress Visualization", d: "Beautiful graphs of momentum toward every goal" },
          { f: "Accountability Check-ins", d: "Daily 2-minute check-in: what happened, what's next" },
          { f: "Goal Conflict Detection", d: "Flags when two goals are competing for the same resource" },
        ].map((f, i) => <Card key={i}><div style={{ fontSize: "0.72rem", color: "#FF9F43", marginBottom: "0.3rem" }}>{f.f}</div><div style={{ fontSize: "0.68rem", color: palette.muted }}>{f.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>4. AI Financial Survival Planner</h2>
      <p style={styles.p}>Designed specifically for users without access to financial advisors — the majority of the world's population. NEXA creates practical, actionable financial plans that work within the reality of irregular income, informal economies, and limited resources.</p>
      <Bullets color="#26de81" items={[
        "Income & expense tracking with natural language ('I spent 5,000 on rent today')",
        "Survival budget calculator — minimum viable monthly cost breakdown",
        "Emergency fund builder — step-by-step plan based on your income reality",
        "Debt management protocol — which debts to pay first, why, and how",
        "Savings automation suggestions — micro-savings goals based on cash flow",
        "Opportunity-income matching — 'Based on your skills, here are 3 income streams you could start this week'",
        "Local financial system integration — mobile money (M-Pesa, GCash), informal savings groups (Susu, ROSCA)",
      ]} />

      <h2 style={styles.heading2}>5. AI Emotional Intelligence Coach</h2>
      <p style={styles.p}>NEXA integrates emotional state into all interactions. It detects emotional signals in language, adjusts its communication style, provides validated mental wellness frameworks, and knows when to be a coach versus when to simply listen.</p>
      <div style={styles.grid2}>
        {[
          { f: "Mood Sensing", d: "Detects emotional state from message tone and adapts responses accordingly" },
          { f: "CBT Micro-tools", d: "Cognitive Behavioral Therapy exercises delivered conversationally" },
          { f: "Stress Mapping", d: "Tracks stress triggers over time and builds personalized resilience plan" },
          { f: "Crisis Routing", d: "Detects distress signals and routes to professional resources immediately" },
          { f: "Gratitude Engine", d: "Structured daily gratitude practice with longitudinal mood tracking" },
          { f: "Emotional Vocabulary Builder", d: "Helps users name and process complex emotions — foundational for clarity" },
        ].map((f, i) => <Card key={i} accent="#45aaf2"><div style={{ fontSize: "0.72rem", color: "#45aaf2", marginBottom: "0.3rem" }}>{f.f}</div><div style={{ fontSize: "0.68rem", color: palette.muted }}>{f.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>6. AI Career Builder</h2>
      <p style={styles.p}>A full career intelligence system — from self-discovery to job offers. NEXA understands your strengths, maps them to market opportunity, builds a personalized career roadmap, helps you prepare for interviews, write proposals, and negotiate offers.</p>
      <Bullets color="#fd9644" items={[
        "Skills inventory + gap analysis vs. your target career",
        "Personalized learning roadmap to close skill gaps",
        "Resume and LinkedIn optimization (contextual, not template)",
        "Cover letter and pitch generation for specific applications",
        "Interview preparation with role-specific coaching",
        "Salary negotiation scripting",
        "Network mapping and outreach strategy",
        "Freelance client acquisition system",
      ]} />

      <h2 style={styles.heading2}>7. Opportunity Discovery Engine</h2>
      <p style={styles.p}>The world is full of opportunities — but they're invisible to most people. NEXA builds a personalized opportunity radar based on your skills, goals, location, and network — surfacing jobs, grants, clients, partnerships, scholarships, and income streams in real-time.</p>
      <Tags tags={["Jobs", "Remote Work", "Grants & Funding", "Freelance Projects", "Scholarships", "Business Partnerships", "Government Programs", "Investment Opportunities", "Community Resources"]} color={palette.accent2} />

      <h2 style={styles.heading2}>8. Voice-First Assistant</h2>
      <p style={styles.p}>For the 2+ billion users in emerging markets where typing is a barrier, NEXA operates natively in voice — fully conversational, in 50+ languages and regional dialects. Voice is not a feature. For a global platform, voice is infrastructure.</p>
    </div>
  );
}

function TrustSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 4 · Trust, Ethics & Human Connection</div>
      <h1 style={styles.heading1}>Trust Is Not a Feature.<br />It Is the Product.</h1>
      <p style={styles.p}>In a world where AI companies harvest data, optimize for engagement, and exploit cognitive biases, NEXA will be radically different. Trust is NEXA's core competitive advantage — and it must be structurally enforced, not merely promised.</p>

      <h2 style={styles.heading2}>Trust Framework</h2>
      <div style={styles.grid2}>
        {[
          { p: "Radical Transparency", d: "Every AI decision is explainable. 'Why did NEXA suggest this?' — always answerable. No black box behavior.", c: palette.accent1 },
          { p: "User Sovereignty", d: "Users own their data, their memory, their insights. NEXA facilitates — it never owns. Full export, full deletion, always.", c: palette.accent2 },
          { p: "Anti-Manipulation Architecture", d: "No dark patterns. No addictive loops. No engagement optimization at the expense of wellbeing. NEXA's metrics are life outcomes, not screen time.", c: "#26de81" },
          { p: "Emotion-Safe Design", d: "Interactions are designed to support emotional regulation, not exploit emotional vulnerability. Crisis detection routes to human help — not continued AI engagement.", c: "#45aaf2" },
          { p: "Privacy by Architecture", d: "End-to-end encryption. Personal memory never used for advertising. No data sold. No third-party surveillance.", c: "#fd9644" },
          { p: "Human Override Always", d: "AI recommendations are suggestions, not commands. Users can always override, ignore, or challenge NEXA's guidance.", c: "#a55eea" },
        ].map((p, i) => <Card key={i} accent={p.c}><div style={{ fontSize: "0.75rem", color: p.c, fontWeight: 600, marginBottom: "0.4rem" }}>{p.p}</div><div style={{ fontSize: "0.7rem", color: palette.muted, lineHeight: 1.7 }}>{p.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>Ethical Memory System</h2>
      <Bullets color={palette.accent1} items={[
        "Explicit consent for every memory category — users choose what NEXA stores",
        "Memory audit trail — users can see exactly what NEXA knows about them",
        "Right to be forgotten — any memory deleted instantly and permanently",
        "Sensitive category protection — mental health, financial stress, relationship data treated with clinical-grade protection",
        "No memory monetization — personal memory is never used to train models or sold to advertisers",
        "Annual memory review — NEXA proactively asks users to audit and prune their memory",
      ]} />

      <h2 style={styles.heading2}>Human-First Design Psychology</h2>
      <div style={styles.grid2}>
        {[
          { p: "Calm Technology", d: "NEXA demands attention only when truly needed. No badge anxiety. No false urgency. Calm, ambient presence." },
          { p: "Encouraging Tone", d: "NEXA never shames, never guilt-trips. Evidence-based motivational interviewing tone in all accountability interactions." },
          { p: "Appropriate Detachment", d: "NEXA actively encourages users to build real-world relationships and not become dependent on AI for emotional support." },
          { p: "Cognitive Load Reduction", d: "Every interface decision reduces friction and mental effort. Complexity is NEXA's problem to solve — not the user's." },
        ].map((p, i) => <Card key={i}><div style={{ fontSize: "0.74rem", color: palette.text, fontWeight: 600, marginBottom: "0.3rem" }}>{p.p}</div><div style={{ fontSize: "0.7rem", color: palette.muted }}>{p.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>The NEXA Trust Pledge</h2>
      <div style={{ ...styles.card, borderColor: palette.accent1 + "50", padding: "1.75rem" }}>
        <div style={{ fontSize: "0.75rem", color: palette.text, lineHeight: 2.1 }}>
          {[
            "We will never sell your data.",
            "We will never use your memory to train AI models without explicit consent.",
            "We will always tell you what we know about you and why.",
            "We will always give you the right to delete everything.",
            "We will never optimize for your addiction — only your growth.",
            "We will always route emotional crises to qualified human help.",
            "We will be honest when we are uncertain.",
            "We will earn your trust every day, or not deserve your use.",
          ].map((pledge, i) => (
            <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "0.25rem" }}>
              <span style={{ color: palette.accent1, flexShrink: 0 }}>◈</span>
              <span>{pledge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GlobalSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 5 · Global Scale & Underserved Markets</div>
      <h1 style={styles.heading1}>Built for the World.<br />Not Just Silicon Valley.</h1>
      <p style={styles.p}>The greatest market opportunity in technology is not the over-served, over-competed markets of North America and Western Europe. It is the 5 billion people in Africa, Southeast Asia, Latin America, and South Asia who have ambition, intelligence, and potential — but lack the infrastructure to execute.</p>

      <h2 style={styles.heading2}>Regional Strategy</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Region</th>
            <th style={styles.th}>Population</th>
            <th style={styles.th}>Primary Need</th>
            <th style={styles.th}>NEXA Strategy</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Africa", "1.4B", "Financial tools, opportunity access, skills development", "Mobile-first, voice-native, M-Pesa integration, local language support"],
            ["Southeast Asia", "700M", "Career acceleration, education, gig economy tools", "USSD fallback, Bahasa/Thai/Vietnamese support, freelance market integration"],
            ["Latin America", "650M", "Small business tools, financial literacy, informal economy", "Portuguese/Spanish primary, PIX/cash integration, street economy support"],
            ["South Asia", "2.0B", "Education, job matching, skill building", "Hindi/Bengali/Tamil voice, low-data mode, WhatsApp channel integration"],
            ["MENA", "400M", "Youth opportunity, entrepreneurship, career growth", "Arabic RTL support, Gulf + North Africa split strategy"],
          ].map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={{ ...styles.td, color: j === 0 ? palette.text : undefined }}>{cell}</td>)}</tr>)}
        </tbody>
      </table>

      <h2 style={styles.heading2}>Technical Adaptations for Global Reach</h2>
      <div style={styles.grid2}>
        {[
          { f: "Low-Bandwidth Mode", d: "Compresses all responses to <2KB. Text-first UI. Images lazy-loaded. Works on 2G networks." },
          { f: "Offline-First Architecture", d: "Core features work without internet — sync when connected. Essential for rural users." },
          { f: "USSD Integration", d: "Access NEXA via basic phone feature codes (*400#) — no smartphone required for core functions." },
          { f: "WhatsApp / Telegram Channel", d: "NEXA accessible via existing messaging apps — zero download friction for new markets." },
          { f: "Voice-Native in 50+ Languages", d: "Full NEXA capability via voice in local languages — including regional dialects and code-switching." },
          { f: "Local Payment Integration", d: "M-Pesa, GCash, PIX, UPI, airtime payments — no credit card required for premium access." },
          { f: "Regional Opportunity Engines", d: "Separate opportunity databases for each region — local jobs, local grants, local business networks." },
          { f: "Cultural Context Engine", d: "AI responses adapt to cultural norms around family, money, ambition, and time in each region." },
        ].map((f, i) => <Card key={i} accent={palette.accent2}><div style={{ fontSize: "0.72rem", color: palette.accent2, marginBottom: "0.3rem" }}>{f.f}</div><div style={{ fontSize: "0.68rem", color: palette.muted }}>{f.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>Informal Economy Support</h2>
      <p style={styles.p}>1.3 billion people work in the informal economy — street vendors, market traders, domestic workers, artisans, casual laborers. These users are completely underserved by every existing AI platform. NEXA builds specific infrastructure for them.</p>
      <Bullets color={palette.accent4} items={[
        "Daily cash flow tracking via voice — 'I sold 3,200 naira today, spent 800 on stock'",
        "Simple inventory management for market traders",
        "Price comparison engine for local goods and services",
        "Micro-loan eligibility assessment and application support",
        "Informal savings group (Susu/ROSCA) management tools",
        "Business formalization pathway — step-by-step guide to registering a business",
        "Tax literacy and compliance tools for first-time formal business owners",
      ]} />

      <h2 style={styles.heading2}>NEXA for Education — Emerging Markets</h2>
      <Bullets color="#45aaf2" items={[
        "Curriculum-aligned tutoring in national languages — not English-first",
        "Exam preparation for local certifications (WAEC, NECO, BECE, etc.)",
        "Scholarship discovery engine — local, regional, and international opportunities",
        "Vocational skills matching — link learning to real local job market demand",
        "Parent + student mode — family accounts for shared learning infrastructure",
      ]} />
    </div>
  );
}

function TechSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 6 · Technology Architecture</div>
      <h1 style={styles.heading1}>The Engineering Blueprint<br />for a Life OS.</h1>

      <h2 style={styles.heading2}>Frontend Stack</h2>
      <div style={styles.grid2}>
        {[
          { layer: "Web App", tech: "Next.js 14 (App Router)", why: "Server components, edge rendering, SEO-optimized, global performance" },
          { layer: "Mobile App", tech: "React Native + Expo", why: "Single codebase for iOS + Android, native performance, OTA updates" },
          { layer: "Desktop", tech: "Tauri (Rust + WebView)", why: "Native desktop performance, smaller bundle than Electron" },
          { layer: "State Management", tech: "Zustand + React Query", why: "Lightweight, performant, excellent async state handling" },
          { layer: "UI System", tech: "Custom Design System (Tailwind)", why: "NEXA's visual language must be proprietary — no generic component libraries" },
          { layer: "Animations", tech: "Framer Motion + Lottie", why: "Polished micro-interactions and milestone celebrations" },
        ].map((t, i) => <Card key={i}><div style={{ fontSize: "0.6rem", color: palette.muted, marginBottom: "0.2rem", letterSpacing: "0.1em" }}>{t.layer}</div><div style={{ fontSize: "0.76rem", color: palette.accent1, marginBottom: "0.3rem", fontWeight: 600 }}>{t.tech}</div><div style={{ fontSize: "0.68rem", color: palette.muted }}>{t.why}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>Backend Infrastructure</h2>
      <div style={styles.grid2}>
        {[
          { layer: "API Layer", tech: "FastAPI (Python)", why: "High performance, native async, excellent AI library ecosystem" },
          { layer: "Database (Primary)", tech: "PostgreSQL + Supabase", why: "Relational + realtime subscriptions, row-level security for privacy" },
          { layer: "Vector Memory DB", tech: "Pinecone + pgvector", why: "Pinecone for scale, pgvector for cost-sensitive memory operations" },
          { layer: "Cache Layer", tech: "Redis (Upstash)", why: "Session state, rate limiting, edge caching" },
          { layer: "Message Queue", tech: "BullMQ + Redis", why: "Async task processing for AI jobs, reports, notifications" },
          { layer: "Search", tech: "Typesense (self-hosted)", why: "Fast, privacy-first full-text search with no external data exposure" },
        ].map((t, i) => <Card key={i}><div style={{ fontSize: "0.6rem", color: palette.muted, marginBottom: "0.2rem", letterSpacing: "0.1em" }}>{t.layer}</div><div style={{ fontSize: "0.76rem", color: palette.accent2, marginBottom: "0.3rem", fontWeight: 600 }}>{t.tech}</div><div style={{ fontSize: "0.68rem", color: palette.muted }}>{t.why}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>AI Model Architecture</h2>
      <p style={styles.p}>NEXA uses a multi-model, multi-provider architecture — never locked to a single AI vendor. This creates resilience, cost optimization, and the ability to use the best model for each specific task type.</p>
      <table style={styles.table}>
        <thead><tr><th style={styles.th}>Task</th><th style={styles.th}>Primary Model</th><th style={styles.th}>Fallback</th><th style={styles.th}>Why</th></tr></thead>
        <tbody>
          {[
            ["General conversation", "Claude 3.5 Sonnet", "GPT-4o", "Best in-context reasoning + nuance"],
            ["Fast responses", "Claude Haiku / GPT-4o mini", "Gemini Flash", "Cost and latency optimization"],
            ["Long-document analysis", "Claude 3.5 Sonnet (200K)", "Gemini 1.5 Pro", "Max context window"],
            ["Voice synthesis", "ElevenLabs", "Azure TTS", "Most natural voice quality"],
            ["Voice recognition", "Whisper (self-hosted)", "Deepgram", "Privacy + multilingual"],
            ["Image generation", "SDXL (self-hosted)", "Flux", "No external data exposure"],
            ["Embeddings / Memory", "text-embedding-3-large", "Cohere Embed", "Vector quality for memory retrieval"],
            ["Code execution", "GPT-4o", "Claude 3.5 Sonnet", "Best structured output for tools"],
          ].map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={{ ...styles.td, color: j === 1 ? palette.accent1 : undefined }}>{cell}</td>)}</tr>)}
        </tbody>
      </table>

      <h2 style={styles.heading2}>Cloud & Scaling Architecture</h2>
      <div style={styles.grid3}>
        {[
          { s: "Primary Cloud", t: "AWS (eu-west + us-east + ap-southeast)", c: palette.accent1 },
          { s: "CDN", t: "Cloudflare (global edge + R2 storage)", c: palette.accent2 },
          { s: "Container Orchestration", t: "Kubernetes (EKS) + Helm", c: "#FF9F43" },
          { s: "CI/CD", t: "GitHub Actions + ArgoCD", c: "#26de81" },
          { s: "Monitoring", t: "Grafana + Prometheus + Sentry", c: "#45aaf2" },
          { s: "Security", t: "Vault (secrets) + SOC2 Type II target", c: "#a55eea" },
        ].map((s, i) => <Card key={i}><div style={{ fontSize: "0.6rem", color: palette.muted, marginBottom: "0.2rem" }}>{s.s}</div><div style={{ fontSize: "0.73rem", color: s.c }}>{s.t}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>Security Architecture</h2>
      <Bullets color={palette.accent3} items={[
        "End-to-end encryption for all personal memory and sensitive data (AES-256)",
        "Zero-knowledge architecture for memory vault — Anthropic/OpenAI cannot read user memories",
        "SOC 2 Type II certification target within 18 months",
        "GDPR, CCPA, NDPR (Nigeria), PDPA (Thailand) compliance from launch",
        "Regular third-party penetration testing (quarterly)",
        "Bug bounty program from public beta",
        "Air-gapped processing option for Enterprise tier sensitive data",
      ]} />
    </div>
  );
}

function RoadmapSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 7 · MVP & Product Roadmap</div>
      <h1 style={styles.heading1}>From Zero to<br />World-Class Platform.</h1>

      <h2 style={styles.heading2}>Phase 1: MVP (Months 1–6)</h2>
      <div style={styles.card}>
        <div style={styles.phaseBadge(palette.accent1)}>◈ PHASE 1 · FOUNDATION</div>
        <div style={styles.grid2}>
          <div>
            <div style={{ fontSize: "0.72rem", color: palette.accent1, marginBottom: "0.5rem", fontWeight: 600 }}>Core Features to Ship</div>
            <Bullets color={palette.accent1} items={[
              "AI conversation center with persistent memory",
              "Onboarding: Life vision + goal setting wizard",
              "Goal tracker + daily task execution",
              "Basic financial tracking",
              "Weekly life report",
              "Web app + mobile app (iOS + Android)",
            ]} />
          </div>
          <div>
            <div style={{ fontSize: "0.72rem", color: palette.accent1, marginBottom: "0.5rem", fontWeight: 600 }}>Launch Targets</div>
            <Bullets color={palette.muted} items={[
              "500 beta users (waitlist → invite)",
              "Product Hunt launch: #1 Product of the Day target",
              "NPS > 70 before scaling",
              "Seed funding: $500K–$1M angel round",
              "3 founding stories published (Substack + LinkedIn)",
            ]} />
          </div>
        </div>
      </div>

      <h2 style={styles.heading2}>Phase 2: Growth (Months 7–18)</h2>
      <div style={styles.card}>
        <div style={styles.phaseBadge(palette.accent2)}>⬡ PHASE 2 · TRACTION</div>
        <div style={styles.grid2}>
          <div>
            <div style={{ fontSize: "0.72rem", color: palette.accent2, marginBottom: "0.5rem", fontWeight: 600 }}>Features Added</div>
            <Bullets color={palette.accent2} items={[
              "Career hub + opportunity engine",
              "Emotional intelligence layer",
              "Voice assistant (5 languages)",
              "Community + accountability groups",
              "Notion / Google Calendar integrations",
              "NEXA Score system",
              "First enterprise / education pilots",
            ]} />
          </div>
          <div>
            <div style={{ fontSize: "0.72rem", color: palette.accent2, marginBottom: "0.5rem", fontWeight: 600 }}>Business Targets</div>
            <Bullets color={palette.muted} items={[
              "10,000 paying users",
              "$300K ARR",
              "Series A fundraise: $5–15M",
              "Partnerships: 2 African universities, 1 NGO",
              "Press: TechCrunch, Sifted, TechCabal",
            ]} />
          </div>
        </div>
      </div>

      <h2 style={styles.heading2}>Phase 3: Scale (Months 19–36)</h2>
      <div style={styles.card}>
        <div style={styles.phaseBadge(palette.accent4)}>▸ PHASE 3 · SCALE</div>
        <div style={styles.grid2}>
          <div>
            <div style={{ fontSize: "0.72rem", color: palette.accent4, marginBottom: "0.5rem", fontWeight: 600 }}>Features & Expansion</div>
            <Bullets color={palette.accent4} items={[
              "Full global language support (50+ languages)",
              "USSD + WhatsApp channels live",
              "NEXA for Business (SME tools)",
              "Opportunity marketplace live",
              "NEXA API developer platform",
              "Offline-first mobile app",
              "Automation + integration library",
            ]} />
          </div>
          <div>
            <div style={{ fontSize: "0.72rem", color: palette.accent4, marginBottom: "0.5rem", fontWeight: 600 }}>Scale Targets</div>
            <Bullets color={palette.muted} items={[
              "100,000 active users",
              "$5M ARR",
              "Series B: $30–60M",
              "Offices: Lagos, London, Singapore",
              "NEXA recognized as category creator",
            ]} />
          </div>
        </div>
      </div>

      <h2 style={styles.heading2}>First 10,000 Users Acquisition Playbook</h2>
      <table style={styles.table}>
        <thead><tr><th style={styles.th}>Channel</th><th style={styles.th}>Target</th><th style={styles.th}>Tactic</th></tr></thead>
        <tbody>
          {[
            ["Founder's Audience", "1,000", "Samuel builds in public — LinkedIn + X content documenting NEXA's build journey. Personal authority converts."],
            ["Waitlist Viral Loop", "2,000", "Waitlist with referral mechanic — 'Skip the line by inviting 3 friends'"],
            ["Community Seeding", "1,500", "Join 20+ communities of target users (African entrepreneurs, student groups, freelancers). Provide genuine value. Mention NEXA organically."],
            ["Product Hunt Launch", "1,500", "Orchestrated PH launch. #1 Product of the Day. Reddit + HN post. 48-hour media push."],
            ["Micro-Influencer Partnerships", "2,000", "Partner with 10–20 micro-influencers in productivity/career/Africa niches. Authentic story-driven content."],
            ["University Partnerships", "2,000", "Free NEXA Pro for first 500 students at 5 African/LatAm universities. Campus ambassadors."],
          ].map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={{ ...styles.td, color: j === 0 ? palette.text : undefined }}>{cell}</td>)}</tr>)}
        </tbody>
      </table>

      <h2 style={styles.heading2}>Funding Narrative for Investors</h2>
      <div style={styles.quote}>
        "We are building the operating system for 5 billion people's lives. Every other AI company is building tools for the already-equipped. NEXA is infrastructure for the rest of the world. We have identified a $4.7 trillion market, a defensible memory-based moat, a product users cannot leave because leaving means losing their life's work, and a founder who understands both the mission and the mechanics of scale. NEXA will be the most important AI platform built outside of Silicon Valley."
      </div>
    </div>
  );
}

function DesignSection() {
  return (
    <div>
      <div style={styles.pageTitle}>Part 8 · Design Philosophy & Visual Identity</div>
      <h1 style={styles.heading1}>Design That Feels Like<br />the Future Trusts You.</h1>

      <h2 style={styles.heading2}>Design Philosophy</h2>
      <p style={styles.p}>NEXA's design language is built on a single principle: <em>Calm Intelligence</em>. The platform should feel extraordinarily capable but never overwhelming. Powerful but never aggressive. Personal but never intrusive. Like having a brilliant, trusted friend who is always available, always organized, and never makes you feel small.</p>

      <div style={styles.grid2}>
        {[
          { p: "Apple Simplicity", d: "Every screen has one primary action. Complexity is hidden until needed. Negative space is used aggressively." },
          { p: "Claude Intelligence", d: "Language is precise, warm, and never condescending. The AI voice feels like a brilliant mentor." },
          { p: "Notion Organization", d: "Everything has its place. The information architecture is intuitive before it is labeled." },
          { p: "Perplexity Clarity", d: "Information is presented at exactly the right density. No more, no less." },
          { p: "Futuristic Calmness", d: "Dark mode primary. Deep navy and midnight backgrounds. Luminous accent colors. Slow, purposeful animations." },
          { p: "Human Warmth", d: "Despite its technology, NEXA feels human. Rounded corners. Warm typography. Celebratory moments." },
        ].map((p, i) => <Card key={i}><div style={{ fontSize: "0.74rem", color: palette.text, fontWeight: 600, marginBottom: "0.3rem" }}>{p.p}</div><div style={{ fontSize: "0.7rem", color: palette.muted }}>{p.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>Color System</h2>
      <table style={styles.table}>
        <thead><tr><th style={styles.th}>Token</th><th style={styles.th}>Color</th><th style={styles.th}>Value</th><th style={styles.th}>Usage</th></tr></thead>
        <tbody>
          {[
            ["--nexa-bg", "#08090D", "Midnight Black", "Primary background"],
            ["--nexa-surface", "#0F1117", "Deep Navy", "Card/panel backgrounds"],
            ["--nexa-accent-mint", "#4DFFD2", "Electric Mint", "Primary CTA, success, progress"],
            ["--nexa-accent-violet", "#7B6FFF", "Electric Violet", "Secondary actions, AI responses"],
            ["--nexa-accent-gold", "#FFD166", "Warm Gold", "Premium, Elite tier, celebrations"],
            ["--nexa-accent-coral", "#FF6B6B", "Warm Coral", "Alerts, urgency, emotional signals"],
            ["--nexa-text", "#E8EAF2", "Cloud White", "Primary text"],
            ["--nexa-muted", "#6B7099", "Storm Grey", "Secondary text, labels"],
          ].map((row, i) => (
            <tr key={i}>
              <td style={{ ...styles.td, color: palette.accent1, fontFamily: "monospace" }}>{row[0]}</td>
              <td style={styles.td}><span style={styles.colorSwatch(row[1])} /></td>
              <td style={styles.td}>{row[1]}</td>
              <td style={styles.td}>{row[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={styles.heading2}>Typography System</h2>
      <div style={styles.grid2}>
        {[
          { role: "Display / Hero", font: "Playfair Display", use: "Big emotional headlines, hero sections, milestone celebrations" },
          { role: "UI / Interface", font: "DM Sans", use: "Navigation, labels, button text, body copy" },
          { role: "Data / Mono", font: "DM Mono", use: "Scores, metrics, code, technical data, stats" },
          { role: "Long-form", font: "Lora (serif)", use: "Weekly life reports, NEXA narrative text, in-depth content" },
        ].map((t, i) => <Card key={i}><div style={{ fontSize: "0.6rem", color: palette.muted, letterSpacing: "0.1em", marginBottom: "0.3rem" }}>{t.role.toUpperCase()}</div><div style={{ fontSize: "0.84rem", color: palette.accent1, fontWeight: 600, marginBottom: "0.3rem" }}>{t.font}</div><div style={{ fontSize: "0.68rem", color: palette.muted }}>{t.use}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>Onboarding Experience</h2>
      <p style={styles.p}>The onboarding experience is NEXA's most critical product moment. It must make users feel genuinely understood within 3 minutes and deliver their first "this platform knows me" moment before they reach the dashboard.</p>
      <div style={styles.grid3}>
        {[
          { s: "Step 1: Welcome", d: "'Tell me your name and where you are in life right now.' — open-ended voice or text entry" },
          { s: "Step 2: Vision", d: "'What does your ideal life look like in 3 years?' — free-form with visual prompt cards" },
          { s: "Step 3: Domains", d: "Select which life areas you want NEXA to help with — beautiful visual domain picker" },
          { s: "Step 4: First Goal", d: "'What's one thing you want to achieve in the next 90 days?' — NEXA creates a plan immediately" },
          { s: "Step 5: Memory Consent", d: "What NEXA will remember, clearly explained — explicit opt-in with trust messaging" },
          { s: "Step 6: Dashboard", d: "Arrive to a pre-configured dashboard that already shows their first goal, first tasks, and a warm greeting" },
        ].map((s, i) => <Card key={i} accent={palette.accent2}><div style={{ fontSize: "0.6rem", color: palette.accent2, letterSpacing: "0.1em", marginBottom: "0.3rem" }}>{s.s.toUpperCase()}</div><div style={{ fontSize: "0.7rem", color: palette.muted }}>{s.d}</div></Card>)}
      </div>

      <h2 style={styles.heading2}>Brand Voice</h2>
      <div style={styles.grid2}>
        {[
          { v: "Warm", d: "NEXA speaks like a trusted friend, not a corporate AI. 'You've been working hard. Let's make sure it counts.'" },
          { v: "Precise", d: "NEXA is direct. No filler words. Every sentence serves the user's goals." },
          { v: "Encouraging", d: "NEXA sees the best in you. Even accountability feels like a friend who believes in you." },
          { v: "Honest", d: "NEXA tells you what you need to hear, not what you want to hear — with care and context." },
        ].map((v, i) => <Card key={i}><div style={{ fontSize: "0.76rem", color: palette.accent1, fontWeight: 600, marginBottom: "0.3rem" }}>{v.v}</div><div style={{ fontSize: "0.7rem", color: palette.muted }}>{v.d}</div></Card>)}
      </div>

      <div style={{ ...styles.card, marginTop: "2rem", borderColor: palette.accent1 + "30", padding: "2rem" }}>
        <div style={{ fontSize: "0.6rem", color: palette.muted, letterSpacing: "0.2em", marginBottom: "1rem" }}>FINAL WORD · EKUNDAYO, SAMUEL OLUWASEGUN</div>
        <div style={styles.quote}>
          "The world does not need another chatbot. The world needs infrastructure. NEXA is that infrastructure — built for the person who has everything to prove and the potential to prove it. We are not building for the already-arrived. We are building for the one who is on the way."
        </div>
        <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <Tags tags={["NEXA AI Platform", "Life Operating System", "Human Advancement", "Built for the World"]} color={palette.accent1} />
        </div>
      </div>
    </div>
  );
}

const sectionComponents = {
  overview: OverviewSection,
  strategy: StrategySection,
  website: WebsiteSection,
  features: FeaturesSection,
  trust: TrustSection,
  global: GlobalSection,
  tech: TechSection,
  roadmap: RoadmapSection,
  design: DesignSection,
};

export default function NEXABlueprint() {
  const [active, setActive] = useState("overview");
  const ActiveSection = sectionComponents[active];

  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; background: #08090D; }
        ::-webkit-scrollbar-thumb { background: #1E2235; border-radius: 2px; }
        body { background: #08090D; }
      `}</style>

      {/* Topbar */}
      <div style={styles.topbar}>
        <div style={styles.logo}>
          <span>NEXA</span>
          <span style={styles.logoTag}>LIFE OPERATING SYSTEM · MASTER BLUEPRINT</span>
        </div>
        <div style={styles.founder}>Founder: Ekundayo, Samuel Oluwasegun</div>
      </div>

      <div style={styles.body}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div style={styles.sidebarLabel}>Blueprint Sections</div>
          {sections.map((s) => (
            <div
              key={s.id}
              style={styles.navItem(active === s.id)}
              onClick={() => setActive(s.id)}
            >
              <span style={{ fontSize: "0.8rem" }}>{s.icon}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={styles.main}>
          <ActiveSection />
          <div style={{ height: "4rem" }} />
        </div>
      </div>
    </div>
  );
}
