import { useState } from "react";
import { motion } from "framer-motion";
import SparksBar from "./SparksBar";
import {
  Check,
  Code2,
  Eye,
  Gauge,
  Layout,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";

const stages = [
  { id: "wireframe", label: "1. Wireframe", icon: Layout },
  { id: "design", label: "2. UI Design", icon: Eye },
  { id: "live", label: "3. Developed Site", icon: Code2 },
];

const devices = [
  { id: "desktop", label: "Desktop", icon: Monitor, width: "100%" },
  { id: "tablet", label: "Tablet", icon: Tablet, width: "76%" },
  { id: "mobile", label: "Mobile", icon: Smartphone, width: "330px" },
];

const perfMetrics = [
  { label: "Largest Contentful Paint (LCP)", template: "4.2s", custom: "1.1s", templatePct: 84, customPct: 24 },
  { label: "Interaction to Next Paint (INP)", template: "310ms", custom: "65ms", templatePct: 78, customPct: 18 },
  { label: "Total JS Payload", template: "1.4 MB", custom: "190 KB", templatePct: 88, customPct: 15 },
];

export default function WebDevStudio() {
  const [stage, setStage] = useState("design");
  const [device, setDevice] = useState("desktop");
  const [showTrust, setShowTrust] = useState(true);
  const [showServices, setShowServices] = useState(true);
  const [showQuickForm, setShowQuickForm] = useState(true);
  const [dualCta, setDualCta] = useState(true);
  const [compareMode, setCompareMode] = useState("split");
  const [labTab, setLabTab] = useState("workspace");

  const activeDevice = devices.find((d) => d.id === device) || devices[0];

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Interactive UI/UX &amp; Build Studio</span>
            <h2>Experience how we move from wireframe to live website</h2>
            <p>
              Switch stages, resize the viewport, toggle page blocks, or inspect usability and
              speed differences below.
            </p>
          </div>
          <div className="svc-segmented" role="tablist" aria-label="Studio mode">
            <button
              type="button"
              role="tab"
              aria-selected={labTab === "workspace"}
              onClick={() => setLabTab("workspace")}
            >
              UI/UX Workspace
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={labTab === "usability"}
              onClick={() => setLabTab("usability")}
            >
              Usability &amp; Speed
            </button>
          </div>
        </div>

        {labTab === "workspace" ? (
          <div className="web-studio-grid">
            <aside className="web-studio-controls" aria-label="Prototype controls">
              <div className="web-control-group">
                <small>Project Stage</small>
                <div className="web-stage-list" role="radiogroup" aria-label="Design stage">
                  {stages.map((s) => {
                    const Icon = s.icon;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={stage === s.id}
                        className={stage === s.id ? "is-active" : ""}
                        onClick={() => setStage(s.id)}
                      >
                        <Icon size={15} aria-hidden="true" />
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="web-control-group">
                <small>Viewport Size</small>
                <div className="web-device-row" role="radiogroup" aria-label="Device preview">
                  {devices.map((d) => {
                    const Icon = d.icon;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="radio"
                        aria-checked={device === d.id}
                        className={device === d.id ? "is-active" : ""}
                        onClick={() => setDevice(d.id)}
                      >
                        <Icon size={15} aria-hidden="true" />
                        <span>{d.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="web-control-group">
                <small>Layout Builder Blocks</small>
                <label className="web-toggle">
                  <input
                    type="checkbox"
                    checked={dualCta}
                    onChange={(e) => setDualCta(e.target.checked)}
                  />
                  <span>Secondary call/WhatsApp button</span>
                </label>
                <label className="web-toggle">
                  <input
                    type="checkbox"
                    checked={showTrust}
                    onChange={(e) => setShowTrust(e.target.checked)}
                  />
                  <span>Client trust strip</span>
                </label>
                <label className="web-toggle">
                  <input
                    type="checkbox"
                    checked={showServices}
                    onChange={(e) => setShowServices(e.target.checked)}
                  />
                  <span>3-column service cards</span>
                </label>
                <label className="web-toggle">
                  <input
                    type="checkbox"
                    checked={showQuickForm}
                    onChange={(e) => setShowQuickForm(e.target.checked)}
                  />
                  <span>Inline callback strip</span>
                </label>
              </div>
            </aside>

            <div className="web-preview-stage">
              <div
                className={`web-device-frame mode-${stage} dev-${device}`}
                style={{ maxWidth: activeDevice.width }}
              >
                <div className="web-browser-bar">
                  <span className="web-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="web-url">
                    {stage === "wireframe"
                      ? "wireframe://architecture-v1"
                      : stage === "design"
                        ? "figma://ui-prototype"
                        : "https://yourbusiness.in"}
                  </span>
                  <span className="web-badge">{device.toUpperCase()}</span>
                </div>

                <div className="web-canvas">
                  <div className="web-mock-nav">
                    <span className="web-mock-logo">
                      {stage === "wireframe" ? "[ LOGO ]" : "BrandMark"}
                    </span>
                    <div className="web-mock-links">
                      <span>Services</span>
                      <span>Process</span>
                      <span className="web-mock-pill">Contact</span>
                    </div>
                  </div>

                  <div className="web-mock-hero">
                    <span className="web-mock-tag">
                      {stage === "wireframe" ? "H1 · Primary Value Proposition" : "Hyderabad · B2B Services"}
                    </span>
                    <h4>
                      {stage === "wireframe"
                        ? "Clear headline explaining who you help and what outcome they get"
                        : "Turn website visits into qualified business conversations"}
                    </h4>
                    <p>
                      {stage === "wireframe"
                        ? "2-line supporting copy answering scope and turnaround."
                        : "Structured pages, fast mobile loading, and a direct enquiry flow."}
                    </p>
                    <div className="web-mock-ctas">
                      <span className="web-mock-btn primary">Request a quote</span>
                      {dualCta && <span className="web-mock-btn ghost">Call +91 96669 76611</span>}
                    </div>
                  </div>

                  {showTrust && (
                    <div className="web-mock-trust">
                      <span>Trusted by teams across Healthcare, Education &amp; Retail</span>
                    </div>
                  )}

                  {showServices && (
                    <div className="web-mock-cards">
                      {["Discovery & UX", "Custom Build", "Speed & SEO"].map((t) => (
                        <div key={t} className="web-mock-card">
                          <strong>{t}</strong>
                          <span>
                            {stage === "wireframe" ? "Short benefit line" : "Built for conversion & clarity"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {showQuickForm && (
                    <div className="web-mock-form">
                      <span>{stage === "wireframe" ? "[ Quick Enquiry Form ]" : "Need a quick callback?"}</span>
                      <div className="web-mock-inputs">
                        <span>Your phone or email</span>
                        <span className="web-mock-submit">Send</span>
                      </div>
                    </div>
                  )}

                  {stage === "live" && (
                    <div className="web-live-footer">
                      <Check size={13} aria-hidden="true" />
                      <span>Semantic HTML · WCAG AA contrast · Schema ready</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="web-usability-grid">
            <div className="web-compare-card">
              <div className="web-compare-head">
                <div>
                  <strong>Before &amp; After Usability Comparison</strong>
                  <small>Compare a cluttered template against structured AsKreativ UX</small>
                </div>
                <div className="svc-segmented" role="group" aria-label="Usability comparison view">
                  {[
                    ["split", "Side by side"],
                    ["before", "Before"],
                    ["after", "After"],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={compareMode === id}
                      onClick={() => setCompareMode(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={compareMode === "split" ? "web-compare-grid" : "web-compare-grid is-single"}>
                {compareMode !== "after" && (
                  <div className="web-compare-layer web-compare-before">
                    <span className="web-compare-label">Before · Cluttered Template</span>
                    <ul>
                      <li>7 competing navigation links &amp; popup banner</li>
                      <li>Vague slogan with no clear next action</li>
                      <li>11-field mandatory form on mobile</li>
                      <li>Small 28px buttons &amp; low-contrast grey text</li>
                    </ul>
                  </div>
                )}

                {compareMode !== "before" && (
                  <div className="web-compare-layer web-compare-after">
                    <span className="web-compare-label">After · AsKreativ UX</span>
                    <ul>
                      <li>Focused 3-link header + direct enquiry CTA</li>
                      <li>Clear 5-second offer headline &amp; proof</li>
                      <li>3-field progressive form + WhatsApp option</li>
                      <li>44px+ touch targets &amp; crisp AA contrast</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="web-perf-card">
              <div className="web-perf-head">
                <Gauge size={18} aria-hidden="true" />
                <div>
                  <strong>Performance Visualisation</strong>
                  <small>Illustrative benchmark: bloated theme vs. lean custom build</small>
                </div>
              </div>

              <div className="web-perf-list">
                {perfMetrics.map((m) => (
                  <div key={m.label} className="web-perf-item">
                    <div className="web-perf-meta">
                      <span>{m.label}</span>
                      <span>
                        <em>Template: {m.template}</em> → <strong>AsKreativ: {m.custom}</strong>
                      </span>
                    </div>
                    <div className="web-perf-bars">
                      <div className="web-perf-track">
                        <motion.div
                          className="web-perf-bar is-template"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${m.templatePct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6 }}
                        />
                      </div>
                      <SparksBar pct={m.customPct} className="web-perf-track" fillClass="web-perf-bar is-custom" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
