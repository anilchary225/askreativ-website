import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Grid, Layers, Package, CreditCard, Sparkles } from "lucide-react";

const palettes = [
  { id: "ask", name: "ASKreativ Cobalt", primary: "#223d96", accent: "#f25e23", bg: "#f6f7fb", ink: "#101838" },
  { id: "forest", name: "Botanical Earth", primary: "#1b4d3e", accent: "#d97742", bg: "#f5f3ee", ink: "#18241f" },
  { id: "charcoal", name: "Editorial Gold", primary: "#17181d", accent: "#c99738", bg: "#f7f5f0", ink: "#17181d" },
  { id: "indigo", name: "Tech Mint", primary: "#2d2a7a", accent: "#12b886", bg: "#f3f5ff", ink: "#15143b" },
];

const typePairings = [
  { id: "editorial", name: "Oswald + Poppins", headingFont: "'Oswald Variable', sans-serif", bodyFont: "'Poppins', Arial, sans-serif" },
  { id: "classic", name: "Georgia Editorial", headingFont: "Georgia, serif", bodyFont: "system-ui, sans-serif" },
  { id: "modern", name: "Geometric Sans", headingFont: "system-ui, -apple-system, sans-serif", bodyFont: "system-ui, sans-serif" },
];

const galleryTouchpoints = [
  { title: "Social Carousel", tag: "1080 × 1350px", line: "Consistent grid, bold headline, clear brand mark" },
  { title: "Product Packaging", tag: "CMYK + Dieline", line: "Tactile label hierarchy with colour-coded SKU badge" },
  { title: "Print Brochure", tag: "A4 Tri-Fold", line: "Structured service breakdown with QR landing link" },
  { title: "Storefront Fascia", tag: "Outdoor Sign", line: "High-contrast monogram legible from 30 metres" },
];

export default function BrandingStudio() {
  const [paletteId, setPaletteId] = useState("ask");
  const [typeId, setTypeId] = useState("editorial");
  const [showGrid, setShowGrid] = useState(true);
  const [previewType, setPreviewType] = useState("card");
  const [compareState, setCompareState] = useState("after");
  const [brandName, setBrandName] = useState("KINETIC STUDIO");

  const palette = palettes.find((p) => p.id === paletteId) || palettes[0];
  const pairing = typePairings.find((t) => t.id === typeId) || typePairings[0];

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Interactive Brand Identity Studio</span>
            <h2>Test typography, colour psychology, and collateral live</h2>
            <p>
              Switch palettes, font pairings, logo construction grids, and live business card or
              packaging previews below.
            </p>
          </div>
          <div className="svc-segmented" role="group" aria-label="Identity comparison">
            {[
              ["before", "Before · Inconsistent"],
              ["after", "After · Brand System"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={compareState === id}
                onClick={() => setCompareState(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="web-studio-grid">
          <aside className="web-studio-controls" aria-label="Brand identity controls">
            <div className="web-control-group">
              <small>Sample Brand Name</small>
              <input
                type="text"
                maxLength={24}
                value={brandName}
                onChange={(e) => setBrandName(e.target.value || "YOUR BRAND")}
                className="brand-name-input"
                aria-label="Sample brand name"
              />
            </div>

            <div className="web-control-group">
              <small>Colour Palette</small>
              <div className="brand-palette-list">
                {palettes.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={paletteId === p.id}
                    className={paletteId === p.id ? "brand-swatch-btn is-active" : "brand-swatch-btn"}
                    onClick={() => setPaletteId(p.id)}
                  >
                    <span className="brand-swatches" aria-hidden="true">
                      <i style={{ background: p.primary }} />
                      <i style={{ background: p.accent }} />
                    </span>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="web-control-group">
              <small>Typography Pairing</small>
              <div className="web-stage-list">
                {typePairings.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={typeId === t.id}
                    className={typeId === t.id ? "is-active" : ""}
                    onClick={() => setTypeId(t.id)}
                  >
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="web-control-group">
              <small>Logo &amp; Collateral View</small>
              <label className="web-toggle">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                />
                <span>Show logo construction grid</span>
              </label>
              <div className="web-device-row" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 8 }}>
                <button
                  type="button"
                  className={previewType === "card" ? "is-active" : ""}
                  onClick={() => setPreviewType("card")}
                >
                  <CreditCard size={14} aria-hidden="true" /> Card
                </button>
                <button
                  type="button"
                  className={previewType === "packaging" ? "is-active" : ""}
                  onClick={() => setPreviewType("packaging")}
                >
                  <Package size={14} aria-hidden="true" /> Box
                </button>
              </div>
            </div>
          </aside>

          <div className="brand-stage-wrap">
            {compareState === "before" ? (
              <div className="brand-before-panel">
                <span className="svc-tag">Before · Unstructured DIY</span>
                <h3>Mismatched fonts, low-contrast colours, and stretched logos</h3>
                <div className="brand-before-grid">
                  <div className="brand-diy-box">
                    <small>Social Post</small>
                    <p style={{ fontFamily: "cursive", color: "#888" }}>Sale!! Visit today</p>
                  </div>
                  <div className="brand-diy-box">
                    <small>Business Card</small>
                    <p style={{ fontFamily: "monospace", color: "#444" }}>Different font &amp; dark grey logo</p>
                  </div>
                  <div className="brand-diy-box">
                    <small>Packaging</small>
                    <p style={{ fontFamily: "serif", color: "#b33" }}>Shifted print colours &amp; no margin</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="brand-live-grid">
                {/* Logo Construction Card */}
                <div className="brand-logo-board" style={{ background: palette.bg, color: palette.ink }}>
                  <div className="brand-board-meta">
                    <span>
                      <Grid size={13} aria-hidden="true" /> Logo Construction
                    </span>
                    <small>{showGrid ? "Grid active" : "Clean mark"}</small>
                  </div>
                  <div className="brand-mark-stage">
                    <svg viewBox="0 0 180 120" className="brand-mark-svg" aria-hidden="true">
                      {showGrid && (
                        <g stroke={palette.primary} strokeOpacity="0.22" strokeWidth="0.7" strokeDasharray="3 3" fill="none">
                          <line x1="20" y1="20" x2="160" y2="20" />
                          <line x1="20" y1="60" x2="160" y2="60" />
                          <line x1="20" y1="100" x2="160" y2="100" />
                          <line x1="50" y1="10" x2="50" y2="110" />
                          <line x1="90" y1="10" x2="90" y2="110" />
                          <line x1="130" y1="10" x2="130" y2="110" />
                          <circle cx="90" cy="60" r="38" />
                        </g>
                      )}
                      <motion.path
                        d="M58 88 L90 28 L122 88 Z"
                        fill="none"
                        stroke={palette.primary}
                        strokeWidth="6"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7 }}
                      />
                      <motion.circle
                        cx="90"
                        cy="66"
                        r="11"
                        fill={palette.accent}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.25, type: "spring", stiffness: 220 }}
                      />
                    </svg>
                    <strong style={{ fontFamily: pairing.headingFont, color: palette.primary }}>
                      {brandName}
                    </strong>
                  </div>
                </div>

                {/* Live Business Card or Packaging Preview */}
                <div className="brand-collateral-board">
                  <div className="brand-board-meta">
                    <span>
                      {previewType === "card" ? <CreditCard size={13} /> : <Package size={13} />}{" "}
                      {previewType === "card" ? "Business Card Preview" : "Packaging Sleeve Preview"}
                    </span>
                    <small>{palette.name}</small>
                  </div>

                  {previewType === "card" ? (
                    <div className="brand-card-pair">
                      <div className="brand-biz-card" style={{ background: palette.primary, color: "#fff" }}>
                        <span className="brand-card-dot" style={{ background: palette.accent }} />
                        <strong style={{ fontFamily: pairing.headingFont }}>{brandName}</strong>
                        <small style={{ fontFamily: pairing.bodyFont }}>Crafted Identity · Hyderabad</small>
                      </div>
                      <div className="brand-biz-card" style={{ background: palette.bg, color: palette.ink, border: `1px solid ${palette.primary}33` }}>
                        <strong style={{ fontFamily: pairing.headingFont, fontSize: 15 }}>{brandName}</strong>
                        <p style={{ fontFamily: pairing.bodyFont }}>
                          hello@yourbrand.in
                          <br />
                          +91 96669 76611
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="brand-pkg-box" style={{ background: palette.bg, color: palette.ink, borderColor: palette.primary }}>
                      <div className="brand-pkg-band" style={{ background: palette.primary, color: "#fff" }}>
                        <span style={{ background: palette.accent }} className="brand-pkg-pill">NEW EDITION</span>
                        <strong style={{ fontFamily: pairing.headingFont }}>{brandName}</strong>
                      </div>
                      <div className="brand-pkg-body">
                        <p style={{ fontFamily: pairing.bodyFont }}>
                          Print-ready dieline with CMYK-calibrated palette and clear hierarchy.
                        </p>
                        <small style={{ color: palette.accent }}>NET WT. 250G · BATCH 04</small>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Horizontal Brand Application Gallery */}
            <div className="brand-app-gallery" aria-label="Brand application gallery">
              {galleryTouchpoints.map((tp) => (
                <div
                  key={tp.title}
                  className="brand-app-tile"
                  style={{ borderTop: `3px solid ${palette.accent}` }}
                >
                  <small>{tp.tag}</small>
                  <strong style={{ fontFamily: pairing.headingFont }}>{tp.title}</strong>
                  <p style={{ fontFamily: pairing.bodyFont }}>{tp.line}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
