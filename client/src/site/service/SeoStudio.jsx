import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Globe, MapPin, Search, Smartphone, Monitor } from "lucide-react";

const keywordScenarios = [
  {
    id: "web-hyd",
    query: "website development company in hyderabad",
    title: "Website Development & UI/UX Services in Hyderabad | ASKreativ",
    url: "https://www.askreativ.in › website-development-services-hyderabad",
    snippet:
      "Custom responsive websites, UI/UX wireframing, CMS, and fast mobile builds for growing businesses. Book a consultation in Hyderabad.",
    localTitle: "ASKreativ Global Solutions",
    localMeta: "Web Design & Digital Agency · Hyderabad, Telangana",
    localAction: "Website · Directions · Call +91 96669 76611",
    intent: "High commercial intent (service + city)",
  },
  {
    id: "erp-mfg",
    query: "custom erp software for small manufacturing",
    title: "Custom ERP, Inventory & Billing Systems for Operations | ASKreativ",
    url: "https://www.askreativ.in › erp-management-systems-hyderabad",
    snippet:
      "Connect sales orders, stock levels, procurement, and invoicing in one role-based dashboard built around your workflow.",
    localTitle: "ASKreativ ERP & Systems Team",
    localMeta: "Business Software & CRM Integration · Hyderabad",
    localAction: "Request Process Audit · View Modules",
    intent: "Solution-aware B2B buyer",
  },
  {
    id: "local-clinic",
    query: "dental clinic near banjara hills",
    title: "Dental Care in Banjara Hills | Appointments & Treatments",
    url: "https://exampleclinic.in › banjara-hills-dental",
    snippet:
      "Same-day dental consultations, root canal care, and transparent treatment plans in Banjara Hills. Book online or call.",
    localTitle: "Sample Clinic · Banjara Hills",
    localMeta: "Open · Closes 8:00 PM · Verified Local Profile",
    localAction: "Call · Book Slot · Directions",
    intent: "Immediate local Map Pack search",
  },
];

const auditItems = [
  { id: "h1", label: "Single descriptive H1 matching search intent", weight: 20 },
  { id: "cwv", label: "Mobile Core Web Vitals (LCP < 2.5s, zero layout shift)", weight: 20 },
  { id: "schema", label: "Service & LocalBusiness JSON-LD schema markup", weight: 20 },
  { id: "gbp", label: "Verified Google Business Profile with matching NAP", weight: 20 },
  { id: "links", label: "Clean internal links & XML sitemap submitted", weight: 20 },
];

const visibilityCurve = [
  { month: "M1", label: "Audit & Tech", pct: 22, detail: "Resolve crawl errors, Core Web Vitals, and Search Console indexing." },
  { month: "M2", label: "On-Page & GBP", pct: 36, detail: "Align service titles, schema, and Google Business Profile categories." },
  { month: "M3", label: "Local Pages", pct: 52, detail: "Publish intent-matched service and location pages for nearby searches." },
  { month: "M4", label: "Content Depth", pct: 68, detail: "Answer buyer comparison questions and strengthen internal linking." },
  { month: "M5", label: "Authority", pct: 81, detail: "Earn credible local citations and relevant industry mentions." },
  { month: "M6", label: "Compounding", pct: 92, detail: "Sustained non-branded impressions, map taps, and organic enquiries." },
];

export default function SeoStudio() {
  const [kwId, setKwId] = useState("web-hyd");
  const [device, setDevice] = useState("desktop");
  const [checked, setChecked] = useState(["h1", "cwv", "gbp"]);
  const [localCompare, setLocalCompare] = useState("optimized");
  const [activeMonth, setActiveMonth] = useState(5);

  const activeKw = keywordScenarios.find((k) => k.id === kwId) || keywordScenarios[0];
  const score = auditItems.reduce((sum, item) => (checked.includes(item.id) ? sum + item.weight : sum), 0);

  const toggleAudit = (id) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Search Engine Results Simulator</span>
            <h2>See how keyword intent, structure, and local SEO shape visibility</h2>
            <p>
              Select a buyer search query, test mobile vs. desktop search appearance, and toggle
              audit items below.
            </p>
          </div>
          <div className="svc-segmented" role="group" aria-label="SERP device view">
            <button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>
              <Monitor size={13} aria-hidden="true" /> Desktop SERP
            </button>
            <button type="button" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}>
              <Smartphone size={13} aria-hidden="true" /> Mobile SERP
            </button>
          </div>
        </div>

        <div className="seo-sim-grid">
          <div className="seo-serp-panel">
            <div className="seo-kw-chips" role="group" aria-label="Sample search queries">
              {keywordScenarios.map((kw) => (
                <button
                  key={kw.id}
                  type="button"
                  aria-pressed={kwId === kw.id}
                  onClick={() => setKwId(kw.id)}
                >
                  <Search size={13} aria-hidden="true" /> {kw.query}
                </button>
              ))}
            </div>

            <div className={device === "mobile" ? "seo-serp-card is-mobile" : "seo-serp-card"}>
              <div className="seo-search-bar">
                <Search size={15} aria-hidden="true" />
                <span>{activeKw.query}</span>
              </div>
              <small className="seo-intent-pill">{activeKw.intent}</small>

              <div className="seo-result-preview">
                <div className="seo-url">
                  <Globe size={13} aria-hidden="true" /> {activeKw.url}
                </div>
                <h3>{activeKw.title}</h3>
                <p>{activeKw.snippet}</p>
              </div>

              <div className="seo-local-pack">
                <div className="seo-local-head">
                  <MapPin size={15} aria-hidden="true" />
                  <strong>
                    {localCompare === "optimized" ? activeKw.localTitle : "Unclaimed / Incomplete Listing"}
                  </strong>
                </div>
                <p>
                  {localCompare === "optimized"
                    ? activeKw.localMeta
                    : "Missing service categories, old phone number, no website link"}
                </p>
                <span>
                  {localCompare === "optimized"
                    ? activeKw.localAction
                    : "Low Map Pack visibility"}
                </span>
              </div>
            </div>

            <div className="seo-local-toggle">
              <span>Local Search Comparison:</span>
              <div className="svc-segmented" role="group" aria-label="Local listing state">
                <button
                  type="button"
                  aria-pressed={localCompare === "unoptimized"}
                  onClick={() => setLocalCompare("unoptimized")}
                >
                  Unoptimized
                </button>
                <button
                  type="button"
                  aria-pressed={localCompare === "optimized"}
                  onClick={() => setLocalCompare("optimized")}
                >
                  Optimized GBP
                </button>
              </div>
            </div>
          </div>

          <div className="seo-right-col">
            <div className="seo-audit-card">
              <div className="seo-audit-head">
                <div>
                  <strong>Website Audit Checklist</strong>
                  <small>Toggle items to see readiness score</small>
                </div>
                <span className="seo-score-badge">{score}% Ready</span>
              </div>
              <div className="seo-audit-list">
                {auditItems.map((item) => {
                  const active = checked.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={active ? "seo-audit-btn is-checked" : "seo-audit-btn"}
                      onClick={() => toggleAudit(item.id)}
                    >
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="seo-chart-card">
              <div className="seo-audit-head">
                <div>
                  <strong>Organic Visibility Trajectory</strong>
                  <small>Illustrative 6-month progression (tap a month)</small>
                </div>
                <span className="seo-score-badge">{visibilityCurve[activeMonth].month} · {visibilityCurve[activeMonth].pct}%</span>
              </div>
              <div className="seo-bars" role="tablist" aria-label="6-month SEO progression">
                {visibilityCurve.map((pt, i) => (
                  <button
                    key={pt.month}
                    type="button"
                    role="tab"
                    aria-selected={activeMonth === i}
                    className={activeMonth === i ? "seo-bar-col is-active" : "seo-bar-col"}
                    onClick={() => setActiveMonth(i)}
                  >
                    <div className="seo-bar-track">
                      <motion.div
                        className="seo-bar-fill"
                        initial={{ height: 0 }}
                        whileInView={{ height: `${pt.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: i * 0.06 }}
                      >
                        <span>{pt.pct}%</span>
                      </motion.div>
                    </div>
                    <strong>{pt.month}</strong>
                    <small>{pt.label}</small>
                  </button>
                ))}
              </div>
              <p className="seo-chart-note" aria-live="polite">
                <strong>{visibilityCurve[activeMonth].label}:</strong> {visibilityCurve[activeMonth].detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
