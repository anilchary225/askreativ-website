import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import "./homeStats.css";

// Published company figures from https://www.askreativ.in/ (About Us).
const stats = [
  ["200+", "Digital Transformations"],
  ["100+", "Clients Served"],
  ["5+", "Years of Experience"],
  ["8", "Services Offered"],
];

function Metric({ value, label }) {
  const count = parseInt(value, 10);
  const suffix = String(value).endsWith("+") ? "+" : "";
  const block = useRef(null);
  const number = useRef(null);
  const visible = useInView(block, { once: true, amount: 0.25 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!visible || reduced) return;
    const animation = animate(0, count, {
      duration: 1.15,
      ease: "easeOut",
      onUpdate: n => { if (number.current) number.current.textContent = Math.round(n).toLocaleString("en-IN"); },
    });
    return () => animation.stop();
  }, [visible, count, reduced]);

  return <div ref={block}>
    <dt>{label}</dt>
    <dd>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        <span ref={number}>{count.toLocaleString("en-IN")}</span>{suffix}
      </span>
    </dd>
  </div>;
}

export default function HomeStats() {
  return <section id="stats" className="home-stats" aria-labelledby="stats-title">
    <h2 id="stats-title">AsKreativ Global Solutions in numbers</h2>
    <dl>{stats.map(([value,label]) => <Metric key={label} value={value} label={label}/>)}</dl>
  </section>;
}
