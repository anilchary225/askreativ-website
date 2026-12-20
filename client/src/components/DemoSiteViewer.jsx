import { useEffect, useRef, useState } from "react";

function RevealBlock({ children, rootRef, className = "", delay = 0, variant = "up" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      {
        root: rootRef?.current || null,
        threshold: 0.16,
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootRef]);

  return (
    <div
      ref={ref}
      className={`demo-reveal demo-reveal--${variant} ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function DemoSiteViewer({ demo }) {
  const scrollContainerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTop = 0;
    setScrollProgress(0);

    const onScroll = () => {
      const max = container.scrollHeight - container.clientHeight;
      setScrollProgress(max > 0 ? container.scrollTop / max : 0);
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [demo?.id]);

  if (!demo) return null;

  const stats = demo.stats || [
    { label: "Performance", value: "99.9%" },
    { label: "Latency", value: "12ms" },
    { label: "Scale", value: "Global" },
  ];

  const features = demo.features || [
    { title: "Modular Core", desc: "Built for speed, clarity, and dark-mode precision." },
    { title: "Real-Time Engine", desc: "Low-latency architecture with instant feedback." },
    { title: "Global Edge", desc: "Distributed delivery across every major region." },
  ];

  return (
    <div
      className="demo-site-viewport"
      ref={scrollContainerRef}
      style={{
        "--demo-accent": demo.accent,
        "--demo-bg": demo.bg || "#09090b",
      }}
    >
      {/* Top Scroll Progress Bar */}
      <div className="demo-scroll-progress-track">
        <div
          className="demo-scroll-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Sticky Demo Navbar */}
      <nav className="demo-site-nav">
        <div className="demo-site-brand">
          <span className="demo-site-dot" />
          <span>{demo.title}</span>
        </div>
        <div className="demo-site-links">
          <span>Overview</span>
          <span>Architecture</span>
          <span>Specs</span>
        </div>
        <span className="demo-site-pill">Launch</span>
      </nav>

      {/* Section 1: Hero */}
      <section className="demo-site-hero">
        <div className="demo-site-hero-glow" />
        <span className="demo-site-badge">
          {demo.category} • {demo.year}
        </span>
        <h3 className="demo-site-h1">{demo.title}</h3>
        <p className="demo-site-lead">{demo.tagline}</p>
        <div className="demo-site-scroll-cue">
          <span>Scroll down to explore &amp; trigger animations</span>
          <span className="demo-site-arrow">↓</span>
        </div>
      </section>

      {/* Section 2: Scroll-Triggered Metrics */}
      <section className="demo-site-section">
        <RevealBlock rootRef={scrollContainerRef} variant="up">
          <span className="demo-section-label">01 / LIVE TELEMETRY</span>
          <h4 className="demo-section-heading">Engineered for measurable impact</h4>
        </RevealBlock>

        <div className="demo-stats-grid">
          {stats.map((s, idx) => (
            <RevealBlock
              key={s.label}
              rootRef={scrollContainerRef}
              delay={idx * 110}
              variant="scale"
              className="demo-stat-card"
            >
              <span className="demo-stat-value">{s.value}</span>
              <span className="demo-stat-label">{s.label}</span>
              <div className="demo-stat-bar">
                <div
                  className="demo-stat-bar-fill"
                  style={{ width: `${72 + idx * 10}%` }}
                />
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Section 3: Scroll-Triggered Visual Showcase */}
      <section className="demo-site-section">
        <RevealBlock rootRef={scrollContainerRef} variant="up">
          <span className="demo-section-label">02 / INTERACTIVE SYSTEM</span>
          <h4 className="demo-section-heading">Motion-driven experience</h4>
        </RevealBlock>

        <RevealBlock
          rootRef={scrollContainerRef}
          delay={120}
          variant="up"
          className={`demo-showcase-panel demo-showcase--${demo.animationStyle || "stagger-nodes"}`}
        >
          {demo.animationStyle === "waveform-pulse" ? (
            <div className="demo-waveform-bars">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  className="demo-wave-bar"
                  style={{
                    height: `${28 + Math.abs(Math.sin(i * 0.6)) * 84}px`,
                    transitionDelay: `${i * 25}ms`,
                  }}
                />
              ))}
            </div>
          ) : demo.animationStyle === "terminal-cascade" ? (
            <div className="demo-terminal-lines">
              <div className="demo-term-line">✓ Initializing {demo.title} runtime...</div>
              <div className="demo-term-line">✓ Propagating edge mesh across 42 regions</div>
              <div className="demo-term-line">✓ Zero-trust mTLS handshake verified (1.9ms)</div>
              <div className="demo-term-line">→ Status: 100% operational</div>
            </div>
          ) : (
            <div className="demo-node-sequence">
              {["Ingest", "Transform", "Synthesize", "Deliver"].map((step, i) => (
                <div
                  key={step}
                  className="demo-node-pill"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <span className="demo-node-idx">0{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}
        </RevealBlock>
      </section>

      {/* Section 4: Scroll-Triggered Capabilities Grid */}
      <section className="demo-site-section">
        <RevealBlock rootRef={scrollContainerRef} variant="up">
          <span className="demo-section-label">03 / CAPABILITIES</span>
          <h4 className="demo-section-heading">Built with precision</h4>
        </RevealBlock>

        <div className="demo-features-grid">
          {features.map((f, idx) => (
            <RevealBlock
              key={f.title}
              rootRef={scrollContainerRef}
              delay={idx * 120}
              variant={idx % 2 === 0 ? "left" : "right"}
              className="demo-feature-card"
            >
              <span className="demo-feature-num">0{idx + 1}</span>
              <h5>{f.title}</h5>
              <p>{f.desc}</p>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Section 5: Bottom CTA + Footer */}
      <section className="demo-site-cta-section">
        <RevealBlock rootRef={scrollContainerRef} variant="scale" className="demo-site-cta-box">
          <h4>Ready to experience {demo.title}?</h4>
          <p>{demo.tagline}</p>
          <span className="demo-site-cta-btn">Explore {demo.url.replace("https://", "")}</span>
        </RevealBlock>
      </section>
    </div>
  );
}
