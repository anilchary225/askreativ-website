import { useState } from "react";
import { BarChart3, Filter, Users } from "lucide-react";
import SparksBar from "./SparksBar";

const audiences = [
  {
    id: "local",
    label: "Local Service Buyers",
    ctr: 0.032,
    cpc: 28,
    convRate: 0.075,
    note: "High-intent city search + local Meta retargeting",
  },
  {
    id: "b2b",
    label: "B2B Decision Makers",
    ctr: 0.019,
    cpc: 52,
    convRate: 0.055,
    note: "Targeted search + LinkedIn/Meta problem-led creatives",
  },
  {
    id: "retail",
    label: "Retail & E-commerce",
    ctr: 0.026,
    cpc: 18,
    convRate: 0.045,
    note: "Catalog shopping ads + dynamic cart remarketing",
  },
];

export default function MarketingStudio() {
  const [budget, setBudget] = useState(45000);
  const [audId, setAudId] = useState("local");
  const [creative, setCreative] = useState("specific");

  const aud = audiences.find((a) => a.id === audId) || audiences[0];
  const creativeBoost = creative === "specific" ? 1.25 : 0.78;
  const clicks = Math.round(budget / aud.cpc);
  const impressions = Math.round(clicks / aud.ctr);
  const landingVisits = Math.round(clicks * 0.84);
  const enquiries = Math.max(1, Math.round(landingVisits * aud.convRate * creativeBoost));
  const cpe = Math.round(budget / enquiries);

  const funnelSteps = [
    { label: "Ad Impressions", value: impressions.toLocaleString("en-IN"), pct: 100 },
    { label: "Ad Clicks", value: clicks.toLocaleString("en-IN"), pct: 68 },
    { label: "Engaged Page Visits", value: landingVisits.toLocaleString("en-IN"), pct: 52 },
    { label: "Illustrative Enquiries", value: enquiries.toLocaleString("en-IN"), pct: 32 },
  ];

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Interactive Campaign &amp; Funnel Simulator</span>
            <h2>See how budget, audience, and creative affect enquiry cost</h2>
            <p>
              Adjust the illustrative monthly ad spend, select an audience segment, and compare
              generic vs. offer-specific ad creative. All figures are illustrative.
            </p>
          </div>
          <span className="mkt-illustrative-badge">Illustrative model · Not a guarantee</span>
        </div>

        <div className="mkt-grid">
          <div className="mkt-controls-card">
            <div className="web-control-group">
              <div className="mkt-budget-head">
                <small>Monthly Ad Budget (Illustrative)</small>
                <strong>₹{budget.toLocaleString("en-IN")}</strong>
              </div>
              <input
                type="range"
                min="15000"
                max="200000"
                step="5000"
                value={budget}
                aria-label="Illustrative monthly advertising budget"
                onChange={(e) => setBudget(Number(e.target.value))}
                className="mkt-slider"
              />
            </div>

            <div className="web-control-group">
              <small>
                <Users size={13} aria-hidden="true" /> Audience Segment
              </small>
              <div className="web-stage-list">
                {audiences.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={audId === a.id}
                    className={audId === a.id ? "is-active" : ""}
                    onClick={() => setAudId(a.id)}
                  >
                    <span>{a.label}</span>
                  </button>
                ))}
              </div>
              <p className="mkt-aud-note">{aud.note}</p>
            </div>

            <div className="web-control-group">
              <small>
                <Filter size={13} aria-hidden="true" /> Campaign Creative Comparison
              </small>
              <div className="mkt-creative-pair">
                <button
                  type="button"
                  aria-pressed={creative === "generic"}
                  className={creative === "generic" ? "mkt-ad-card is-active" : "mkt-ad-card"}
                  onClick={() => setCreative("generic")}
                >
                  <small>Ad A · Generic</small>
                  <strong>“We provide quality solutions for your business”</strong>
                  <span>Vague offer → lower conversion</span>
                </button>
                <button
                  type="button"
                  aria-pressed={creative === "specific"}
                  className={creative === "specific" ? "mkt-ad-card is-active" : "mkt-ad-card"}
                  onClick={() => setCreative("specific")}
                >
                  <small>Ad B · Problem + CTA</small>
                  <strong>“Book a 20-min Website &amp; Funnel Audit in Hyderabad”</strong>
                  <span>Clear audience &amp; next step</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mkt-dashboard-card">
            <div className="mkt-kpi-row">
              <div className="mkt-kpi-box">
                <small>Est. Enquiries (Illustrative)</small>
                <strong>{enquiries}</strong>
              </div>
              <div className="mkt-kpi-box">
                <small>Est. Cost Per Enquiry</small>
                <strong>₹{cpe.toLocaleString("en-IN")}</strong>
              </div>
              <div className="mkt-kpi-box">
                <small>Est. Clicks</small>
                <strong>{clicks.toLocaleString("en-IN")}</strong>
              </div>
            </div>

            <div className="mkt-funnel-box">
              <div className="mkt-funnel-title">
                <BarChart3 size={15} aria-hidden="true" />
                <strong>Interactive Conversion Funnel (Illustrative)</strong>
              </div>
              <div className="mkt-funnel-bars">
                {funnelSteps.map((step) => (
                  <div key={step.label} className="mkt-funnel-row">
                    <div className="mkt-funnel-meta">
                      <span>{step.label}</span>
                      <strong>{step.value}</strong>
                    </div>
                    <SparksBar pct={step.pct} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
