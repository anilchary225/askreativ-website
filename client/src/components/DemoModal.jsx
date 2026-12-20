import { useEffect } from "react";
import DemoSiteViewer from "./DemoSiteViewer";

export default function DemoModal({ demo, onClose }) {
  useEffect(() => {
    if (!demo) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [demo, onClose]);

  if (!demo) return null;

  return (
    <div className="demo-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="demo-modal" onClick={(e) => e.stopPropagation()}>
        <div className="demo-modal-header">
          <div className="demo-modal-chrome-dots">
            <span style={{ background: "#ef4444" }} />
            <span style={{ background: "#f59e0b" }} />
            <span style={{ background: "#10b981" }} />
          </div>

          <div className="demo-modal-address">{demo.url}</div>

          <button className="demo-modal-close" onClick={onClose} aria-label="Close preview">
            ✕
          </button>
        </div>

        <DemoSiteViewer demo={demo} />

        <div className="demo-modal-footer">
          <span className="demo-modal-meta">
            {demo.title} — {demo.category} ({demo.year})
          </span>
          <button className="demo-modal-btn" onClick={onClose}>
            Back to Showcase
          </button>
        </div>
      </div>
    </div>
  );
}
