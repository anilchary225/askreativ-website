import {answers} from "../answers";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { services } from "../catalog";
import { treatments } from "../../city/ServiceObjects";
import ProjectBrief from "../ProjectBrief";
import GradientMotionBg from "../GradientMotionBg";
import SparksBar from "./SparksBar";

const heroPalettes = {
  web: ["#223d96", "#3b66f5", "#f25e23"],
  branding: ["#e85d22", "#f59e0b", "#be123c"],
  seo: ["#0f766e", "#1f7a5c", "#3b82f6"],
  marketing: ["#6d28d9", "#7c4dff", "#f25e23"],
  traditional: ["#c2410c", "#d96b27", "#eab308"],
  apps: ["#1d4ed8", "#2563eb", "#06b6d4"],
  erp: ["#0f766e", "#14b8a6", "#223d96"],
  ai: ["#5b21b6", "#6d28d9", "#ec4899"],
};

const stagePalettes = [
  ["#2563eb", "#06b6d4", "#6366f1"],
  ["#f25e23", "#f59e0b", "#e11d48"],
  ["#0f766e", "#10b981", "#3b82f6"],
  ["#6d28d9", "#a855f7", "#ec4899"],
  ["#b45309", "#fb923c", "#4338ca"],
];

export function ServiceBackground({ variant = "threads", accent, serviceId = "web" }) {
  const reduced = useReducedMotion();
  const colors = heroPalettes[serviceId] || heroPalettes.web;

  const threadsPaths = [
    "M-40 90 C 260 20, 520 170, 820 80 S 1240 20, 1520 110",
    "M-40 135 C 280 65, 540 205, 840 120 S 1260 60, 1520 150",
    "M-40 180 C 300 110, 560 245, 860 160 S 1280 105, 1520 190",
    "M-40 225 C 320 155, 580 285, 880 200 S 1300 150, 1520 230",
    "M-40 270 C 340 200, 600 325, 900 240 S 1320 195, 1520 270",
  ];

  return (
    <div className={`svc-bg svc-bg-design-${serviceId}`} aria-hidden="true" style={{ "--svc-accent": accent }}>
      <GradientMotionBg colors={colors} />

      {serviceId === "web" && (
        <svg className="svc-bg-overlay svc-bg-threads" viewBox="0 0 1440 360" preserveAspectRatio="none">
          {threadsPaths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth={i === 2 ? "1.6" : "1"}
              strokeOpacity={0.16 + i * 0.04}
              initial={false}
              animate={reduced ? undefined : { y: [0, i % 2 === 0 ? -8 : 8, 0] }}
              transition={{ duration: 7 + i * 1.1, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </svg>
      )}

      {serviceId === "branding" && (
        <svg className="svc-bg-overlay" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
          {[110, 175, 240, 310].map((r, i) => (
            <motion.circle
              key={r}
              cx="610"
              cy="250"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray={i % 2 === 0 ? "6 6" : undefined}
              strokeOpacity={0.16}
              animate={reduced ? undefined : { rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 40 + i * 10, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "610px 250px" }}
            />
          ))}
        </svg>
      )}

      {serviceId === "apps" && (
        <svg className="svc-bg-overlay" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
          {[140, 210, 280].map((r, i) => (
            <motion.ellipse
              key={r}
              cx="620"
              cy="250"
              rx={r * 1.3}
              ry={r * 0.72}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity={0.15}
              animate={reduced ? undefined : { rotate: [i * 15, i * 15 + 180, i * 15 + 360] }}
              transition={{ duration: 32 + i * 8, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "620px 250px" }}
            />
          ))}
        </svg>
      )}

      {serviceId === "ai" && (
        <svg className="svc-bg-overlay" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
          <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" fill="currentColor" fillOpacity="0.35">
            <line x1="480" y1="120" x2="620" y2="190" />
            <line x1="620" y1="190" x2="710" y2="120" />
            <line x1="620" y1="190" x2="540" y2="310" />
            <line x1="540" y1="310" x2="690" y2="350" />
            <line x1="620" y1="190" x2="690" y2="350" />
            {[
              [480, 120],
              [620, 190],
              [710, 120],
              [540, 310],
              [690, 350],
            ].map(([cx, cy], i) => (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="4.5"
                animate={reduced ? undefined : { r: [4, 7, 4], opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 3 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </g>
        </svg>
      )}

      {(serviceId === "seo" || serviceId === "marketing" || serviceId === "traditional" || serviceId === "erp") && (
        <div className={`svc-bg-pattern svc-pattern-${serviceId}`} />
      )}
    </div>
  );
}

export function SplitHeadline({ text, highlightWord }) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <h1 className="svc-headline">
      {words.map((word, i) => {
        const isHighlight =
          highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span key={i}>
            <span className="svc-word-mask">
              <motion.span
                className={isHighlight ? "svc-word svc-word-accent" : "svc-word"}
                initial={reduced ? false : { y: "105%", opacity: 0, filter: "blur(6px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 0.48,
                  delay: reduced ? 0 : i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </h1>
  );
}

export function ServiceHero({ data, customVisual }) {
  const { id, accent, accentSoft, bgVariant, hero } = data;
  const [modeIndex, setModeIndex] = useState(0);
  const activeMode = hero.heroPreviewModes?.[modeIndex];
  const reduced = useReducedMotion();

  return (
    <section
      className="svc-hero"
      style={{ "--svc-accent": accent, "--svc-accent-soft": accentSoft }}
    >
      <ServiceBackground variant={bgVariant} accent={accent} serviceId={id} />
      <div className="svc-shell svc-hero-grid">
        <div className="svc-hero-copy">
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Link className="svc-back-link" to="/#story">
              <ArrowLeft size={15} /> Back to services
            </Link>
          </motion.div>
          <motion.div
            className="svc-eyebrow"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.06 }}
          >
            <span className="svc-dot" aria-hidden="true" />
            {hero.eyebrow}
          </motion.div>
          <SplitHeadline text={hero.headline} highlightWord={hero.highlightWord} />
          <motion.p
            className="svc-lead"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            {hero.summary}
          </motion.p>
          <motion.div
            className="svc-hero-actions"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
          >
            <Link className="svc-btn-primary" to={"/contact?service=" + id}>
              {hero.primaryCta} <ArrowUpRight size={16} />
            </Link>
            <a className="svc-btn-secondary" href="#interactive-lab">
              {hero.secondaryCta} <ArrowDown size={15} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="svc-hero-visual"
          initial={reduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {customVisual ? (
            customVisual
          ) : (
            <div className="svc-glow-card">
              <div className="svc-glow-top">
                <span className="svc-glow-title">
                  <Sparkles size={14} aria-hidden="true" /> {hero.heroPreviewTitle}
                </span>
                <div className="svc-segmented" role="tablist" aria-label={hero.heroPreviewTitle}>
                  {hero.heroPreviewModes.map((m, i) => (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={modeIndex === i}
                      onClick={() => setModeIndex(i)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
              {activeMode && (
                <motion.div
                  key={activeMode.id}
                  className="svc-glow-body"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="svc-glow-kpi">
                    <strong>{activeMode.metric}</strong>
                    <span>{activeMode.metricSub}</span>
                  </div>
                  <ul className="svc-glow-list">
                    {activeMode.points.map((pt) => (
                      <li key={pt}>
                        <Check size={14} aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function ChallengesSection({ data }) {
  const { challenges, accent } = data;
  const [selected, setSelected] = useState(0);
  const current = challenges.items[selected];
  const reduced = useReducedMotion();

  return (
    <section className="svc-section svc-challenges" style={{ "--svc-accent": accent }}>
      <div className="svc-shell">
        <motion.div
          className="svc-section-head"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42 }}
        >
          <span className="svc-eyebrow">{challenges.eyebrow}</span>
          <h2>{answers[data.id][0]}</h2>
          <p>{answers[data.id][1]}</p>
        </motion.div>

        <div className="svc-challenges-grid">
          <div className="svc-challenge-list" role="tablist" aria-label="Common customer challenges">
            {challenges.items.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected === i}
                className="svc-challenge-tab"
                onClick={() => setSelected(i)}
                initial={reduced ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                whileHover={reduced ? undefined : { x: 4 }}
              >
                <span className="svc-tag">{item.tag}</span>
                <strong>{item.problem}</strong>
              </motion.button>
            ))}
          </div>

          <motion.div
            key={current.id}
            className="svc-challenge-detail"
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div className="svc-detail-block">
              <small>Why this happens</small>
              <p>{current.cause}</p>
            </div>
            <div className="svc-detail-divider" aria-hidden="true" />
            <div className="svc-detail-block svc-detail-solution">
              <small>How AsKreativ solves it</small>
              <p>{current.deliverable}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ApproachSection({ data }) {
  const { approach, accent } = data;
  const reduced = useReducedMotion();
  return (
    <section className="svc-section svc-approach" style={{ "--svc-accent": accent }}>
      <div className="svc-shell svc-approach-grid">
        <motion.div
          className="svc-approach-intro"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42 }}
        >
          <span className="svc-eyebrow">{approach.eyebrow}</span>
          <h2>How does AsKreativ approach the work?</h2>
          <p>{approach.summary}</p>
        </motion.div>
        <div className="svc-pillars">
          {approach.pillars.map((pillar, i) => (
            <motion.div
              className="svc-pillar-row"
              key={pillar.title}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: i * 0.08 }}
            >
              <span className="svc-pillar-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ScopeBento({ data }) {
  const { scope, accent } = data;
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);
  const reduced = useReducedMotion();

  const visibleItems = useMemo(
    () => (filter === "all" ? scope.items : scope.items.filter((it) => it.category === filter)),
    [filter, scope.items]
  );

  return (
    <section id="scope" className="svc-section svc-scope" style={{ "--svc-accent": accent }}>
      <div className="svc-shell">
        <div className="svc-scope-top">
          <div>
            <span className="svc-eyebrow">{scope.eyebrow}</span>
            <h2>What does this service include?</h2>
            <p>Options include {scope.items[0].title}, {scope.items[1].title} and {scope.items[2].title}. Select a deliverable for details.</p>
          </div>
          {scope.categories && (
            <div className="svc-filter-bar" role="group" aria-label="Filter deliverables">
              {scope.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={filter === cat.id}
                  onClick={() => setFilter(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="svc-bento-grid">
          {visibleItems.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                layout={false}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: (idx % 6) * 0.04 }}
                className={isOpen ? "svc-bento-card is-open" : "svc-bento-card"}
                onPointerMove={e=>{
                  if(reduced || e.pointerType!=="mouse")return;
                  const r=e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--tilt-x", (-(e.clientY-r.top-r.height/2)/r.height*12)+"deg");
                  e.currentTarget.style.setProperty("--tilt-y", ((e.clientX-r.left-r.width/2)/r.width*12)+"deg");
                }}
                onPointerEnter={e=>{if(e.pointerType==="mouse")setExpandedId(item.id)}}
                onPointerLeave={e=>{
                  e.currentTarget.style.setProperty("--tilt-x","0deg");
                  e.currentTarget.style.setProperty("--tilt-y","0deg");
                  if(e.pointerType==="mouse" && !e.currentTarget.querySelector(":focus-visible"))
                    setExpandedId(id=>id===item.id?null:id);
                }}
                onBlur={e=>{
                  if(!e.currentTarget.contains(e.relatedTarget))
                    setExpandedId(id=>id===item.id?null:id);
                }}
              >
                <div className="svc-tilt-surface">
                  <svg className="svc-wave-background" viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
                    {Array.from({length:22},(_,n)=>{
                      const points=Array.from({length:81},(_,j)=>{
                        const x=j*5;
                        const y=30+n*7+Math.sin(x/400*Math.PI*2*1.1+n*.15)*23+
                          Math.cos(x/400*Math.PI*3.1+n*.095)*7;
                        return (j?"L":"M")+x+" "+y.toFixed(2);
                      }).join(" ");
                      return <path key={n} d={points} style={{"--wave-index":n}}/>;
                    })}
                  </svg>
                <button
                  type="button"
                  className="svc-bento-trigger"
                  aria-expanded={isOpen}
                  onClick={e => setExpandedId(e.detail && matchMedia("(hover:hover)").matches ? item.id : isOpen ? null : item.id)}
                >
                  <div className="svc-bento-head">
                    <h3>{item.title}</h3>
                    <Plus size={16} className="svc-bento-plus" aria-hidden="true" />
                  </div>
                  <p>{item.summary}</p>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="svc-bento-deliverable"
                      initial={reduced ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduced ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <small>Deliverable</small>
                      <p>{item.deliverable}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProcessStack({ data }) {
  const { id, process, accent } = data;
  const steps = process.steps || [];
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || steps.length <= 1) return;
    const duration = 5200;
    const start = performance.now();
    const timer = setInterval(() => {
      const pct = Math.min(100, ((performance.now() - start) / duration) * 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setActive((curr) => (curr + 1) % steps.length);
        setProgress(0);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [active, reduced, steps.length]);

  const current = steps[active] || steps[0];

  function selectStep(index) {
    setActive(index);
    setProgress(0);
  }

  return (
    <section
      className="svc-section svc-process svc-process-hero6"
      style={{ "--svc-accent": accent }}
    >
      <div className="svc-shell svc-h6-grid">
        {/* Left Column: Persistent header + rotating 2-tone step headline & copy */}
        <div className="svc-h6-left">
          <div className="svc-h6-meta">
            <span className="svc-eyebrow">{process.eyebrow}</span>
            <p className="svc-h6-intro">{process.heading}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.phase}
              className="svc-h6-copy"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="svc-h6-headline">
                <span>{current.phase}</span>
                <span className="svc-h6-muted">{current.title}</span>
              </h2>
              <p className="svc-h6-body">{current.body}</p>
            </motion.div>
          </AnimatePresence>

          <div className="svc-h6-actions">
            <div className="svc-involvement">
              <Check size={14} aria-hidden="true" />
              <span>Your team: {current.involvement}</span>
            </div>
            <Link className="svc-btn-primary" to={"/contact?service=" + id}>
              Start a project <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Center Segmented Progress Divider */}
        <div
          className="svc-h6-progress"
          role="tablist"
          aria-label="Working process stages"
        >
          {steps.map((step, i) => {
            const fill = i < active ? 100 : i === active ? (reduced ? 100 : progress) : 0;
            return (
              <button
                key={step.phase}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-current={active === i ? "step" : undefined}
                aria-label={`Stage ${i + 1}: ${step.phase}`}
                className={active === i ? "svc-h6-seg is-active" : "svc-h6-seg"}
                onClick={() => selectStep(i)}
              >
                <span className="svc-h6-track">
                  <span
                    className="svc-h6-fill"
                    style={{ "--fill": `${fill}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Masked Vertical-Slide Stage Visual Card */}
        <div className="svc-h6-media">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.phase}
              className="svc-h6-card"
              initial={reduced ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -24 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <GradientMotionBg colors={stagePalettes[active % stagePalettes.length]} />
              <div className="svc-h6-card-top">
                <span className="svc-h6-step-num">
                  {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
                <span className="svc-h6-pill">{current.phase.split("/")[1]?.trim() || "Stage"}</span>
              </div>

              <div className="svc-h6-card-center">
                <h3>{current.title}</h3>
                <p>{current.body}</p>
              </div>

              <div className="svc-h6-card-foot">
                <small>Client Checkpoint</small>
                <strong>{current.involvement}</strong>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function OutcomesSection({ data }) {
  const { outcomes, accent } = data;
  const [view, setView] = useState("after");

  return (
    <section className="svc-section svc-outcomes" style={{ "--svc-accent": accent }}>
      <div className="svc-shell svc-outcomes-grid">
        <div>
          <span className="svc-eyebrow">{outcomes.eyebrow}</span>
          <h2>How do we know what changed?</h2>
          <p>{answers[data.id][2]}</p>
          <div className="svc-measure-box">
            <h3>Which measures matter?</h3>
            <ul>
              {outcomes.howMeasured.map((m) => (
                <li key={m}>
                  <Check size={14} aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="svc-bar-panel">
          <div className="svc-bar-head">
            <div>
              <strong>Illustrative benchmark</strong>
              <small>{outcomes.disclaimer}</small>
            </div>
            <div className="svc-segmented" role="group" aria-label="Comparison state">
              <button
                type="button"
                aria-pressed={view === "before"}
                onClick={() => setView("before")}
              >
                Before
              </button>
              <button
                type="button"
                aria-pressed={view === "after"}
                onClick={() => setView("after")}
              >
                After
              </button>
            </div>
          </div>

          <div className="svc-bars">
            {outcomes.metrics.map((metric) => {
              const val = view === "after" ? metric.after : metric.before;
              return (
                <div className="svc-bar-item" key={metric.label}>
                  <div className="svc-bar-meta">
                    <span>{metric.label}</span>
                    <strong>{val}%</strong>
                  </div>
                  <SparksBar pct={val} />
                  <small>{metric.note}</small>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhySection({ data }) {
  const { whyAskreativ, accent } = data;
  return (
    <section className="svc-section svc-why" style={{ "--svc-accent": accent }}>
      <div className="svc-shell">
        <div className="svc-section-head">
          <span className="svc-eyebrow">{whyAskreativ.eyebrow}</span>
          <h2>Why choose AsKreativ for this work?</h2>
          <p>We connect the work to your business goals and agree on how to review progress with your team.</p>
        </div>
        <div className="svc-why-grid">
          {whyAskreativ.points.map((pt, i) => (
            <motion.div
              className="svc-why-card"
              key={pt.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: i * 0.06 }}
            >
              <h3>{pt.title}</h3>
              <p>{pt.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedServices({ relatedIds }) {
  const reduced = useReducedMotion();
  const items = relatedIds
    .map((id) => services.find((s) => s.id === id))
    .filter(Boolean);

  return (
    <section className="svc-section svc-related">
      <div className="svc-shell">
        <motion.div
          className="svc-section-head"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
        >
          <span className="svc-eyebrow">Connected capabilities</span>
          <h2>Which other services can help?</h2>
          <p>Choose the next service based on where customers need help, from finding your business to completing a booking.</p>
        </motion.div>
        <div className="svc-related-rail">
          {items.map((item, i) => {
            const [light, tone, goal] = treatments[item.id] || ["#dce5ff", "#223d96", ""];
            return (
              <motion.div
                key={item.id}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: i * 0.06 }}
                whileHover={reduced ? undefined : { y: -4 }}
              >
                <Link
                  to={item.path}
                  className="svc-related-card"
                  style={{ "--card-light": light, "--card-tone": tone, height: "100%" }}
                >
                  <div className="svc-related-top">
                    <span>{item.name}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </div>
                  <strong>{goal || item.description}</strong>
                  <p>{item.description}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceFAQ({ faqs }) {
  const [query, setQuery] = useState("");
  const [searchOpen,setSearchOpen]=useState(false);
  useEffect(()=>{if(searchOpen)document.getElementById("service-faq-search")?.focus({preventScroll:true})},[searchOpen]);
  const filtered = faqs.filter(
    ([q, a]) =>
      q.toLowerCase().includes(query.trim().toLowerCase()) ||
      a.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section className="svc-section svc-faq" id="faq">
      <div className="svc-shell svc-faq-grid">
        <div className="svc-faq-intro">
          <span className="svc-eyebrow">Frequently asked questions</span>
          <h2>What should I check before starting?</h2>
          <p>
            Confirm the scope, timeline, ownership and support arrangements before you approve the project.
          </p>
          <div className={"svc-faq-search "+(searchOpen?"is-open":"")}>
            <button type="button" aria-label={searchOpen?"Close filter":"Open filter"}
              aria-expanded={searchOpen} onClick={()=>{
                setSearchOpen(!searchOpen);
                if(searchOpen)setQuery("");
              }}><Search size={18} aria-hidden="true"/></button>
            {searchOpen && <input id="service-faq-search" type="search"
              placeholder="Filter questions..." aria-label="Filter questions"
              value={query} onChange={e=>setQuery(e.target.value)}
              onKeyDown={e=>{if(e.key==="Escape"){setSearchOpen(false);setQuery("")}}}/>}
          </div>
        </div>

        <div className="svc-faq-list">
          {filtered.length === 0 ? (
            <p className="svc-faq-empty">
              No matching questions.{" "}
              <button type="button" onClick={() => setQuery("")}>
                Show all
              </button>
            </p>
          ) : (
            filtered.map(([q, a], i) => (
              <motion.details
                key={q}
                className="svc-faq-item"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (i % 5) * 0.04 }}
              >
                <summary>
                  <span>{q}</span>
                  <Plus size={16} aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </motion.details>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export function ServiceCTA({ serviceId }) {
  return (
    <div className="svc-cta-wrap">
      <ProjectBrief defaultService={serviceId} />
    </div>
  );
}
