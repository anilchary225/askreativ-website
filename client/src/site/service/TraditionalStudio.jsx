import { useState } from "react";
import { QrCode, Signpost, Newspaper, BookOpen, Smartphone } from "lucide-react";

const formats = [
  { id: "hoarding", label: "Roadside Hoarding", icon: Signpost, size: "20ft × 10ft", context: "3-second traffic read" },
  { id: "newspaper", label: "Newspaper Half-Page", icon: Newspaper, size: "33cm × 25cm", context: "Morning print reader" },
  { id: "brochure", label: "A4 Tri-Fold Brochure", icon: BookOpen, size: "210mm × 297mm", context: "Detailed table review" },
];

const headlinePresets = [
  "BUILT FOR SPEED. READY FOR GROWTH.",
  "VISIT OUR NEW HYDERABAD STUDIO.",
  "UPGRADE YOUR BUSINESS SYSTEMS TODAY.",
];

const placements = [
  { title: "Junction Hoarding", metric: "High-speed recall", note: "5–7 words, 1 bold number or short brand URL" },
  { title: "Metro / Bus Shelter", metric: "Pause & QR scan", note: "Dwell time allows scannable QR offer" },
  { title: "Local Newspaper", metric: "High trust", note: "Structured offer + clear phone & WhatsApp" },
  { title: "Event Standee", metric: "Direct walk-ins", note: "QR linked to instant mobile enquiry form" },
];

export default function TraditionalStudio() {
  const [formatId, setFormatId] = useState("hoarding");
  const [headline, setHeadline] = useState(headlinePresets[0]);
  const [qrScanned, setQrScanned] = useState(false);

  const activeFormat = formats.find((f) => f.id === formatId) || formats[0];

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Interactive Billboard &amp; Print Studio</span>
            <h2>Preview campaign headlines, print formats, and QR tracking</h2>
            <p>
              Switch between outdoor and print formats, edit the campaign headline, and test the
              offline-to-online QR handoff below.
            </p>
          </div>
        </div>

        <div className="web-studio-grid">
          <aside className="web-studio-controls" aria-label="Print campaign controls">
            <div className="web-control-group">
              <small>Print / Outdoor Format</small>
              <div className="web-stage-list">
                {formats.map((f) => {
                  const Icon = f.icon;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={formatId === f.id}
                      className={formatId === f.id ? "is-active" : ""}
                      onClick={() => setFormatId(f.id)}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="web-control-group">
              <small>Campaign Headline</small>
              <input
                type="text"
                maxLength={48}
                value={headline}
                onChange={(e) => setHeadline(e.target.value || headlinePresets[0])}
                className="brand-name-input"
                aria-label="Campaign headline"
              />
              <div className="trad-presets">
                {headlinePresets.map((p, i) => (
                  <button key={p} type="button" onClick={() => setHeadline(p)}>
                    Preset {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="web-control-group">
              <small>QR Campaign Demonstration</small>
              <button
                type="button"
                className={qrScanned ? "trad-qr-btn is-active" : "trad-qr-btn"}
                onClick={() => setQrScanned((v) => !v)}
              >
                <QrCode size={16} aria-hidden="true" />
                <span>{qrScanned ? "Reset QR scan demo" : "Simulate QR scan"}</span>
              </button>
            </div>
          </aside>

          <div className="brand-stage-wrap">
            <div className={`trad-preview-board format-${formatId}`}>
              <div className="trad-board-meta">
                <span>{activeFormat.label} · {activeFormat.size}</span>
                <small>{activeFormat.context}</small>
              </div>

              <div className="trad-canvas">
                <div className="trad-canvas-copy">
                  <span className="trad-brand-pill">AsKreativ · HYDERABAD</span>
                  <h3>{headline}</h3>
                  {formatId === "brochure" && (
                    <p>
                      Structured 3-panel breakdown covering key services, transparent timelines, and
                      direct contact details.
                    </p>
                  )}
                  <div className="trad-contact-line">
                    <span>askreativ.in</span>
                    <span>+91 96669 76611</span>
                  </div>
                </div>

                <div className="trad-qr-box">
                  <QrCode size={46} aria-hidden="true" />
                  <small>Scan for offer</small>
                </div>
              </div>

              {qrScanned && (
                <div className="trad-qr-result" aria-live="polite">
                  <Smartphone size={16} aria-hidden="true" />
                  <div>
                    <strong>QR Scan Tracked → Campaign Landing Page Opened</strong>
                    <p>
                      UTM source: <code>{formatId}_campaign</code> · Visitor lands on a fast mobile
                      page with 1-tap WhatsApp &amp; quote form.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="brand-app-gallery" aria-label="Placement comparison">
              {placements.map((pl) => (
                <div key={pl.title} className="brand-app-tile">
                  <small>{pl.metric}</small>
                  <strong>{pl.title}</strong>
                  <p>{pl.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
