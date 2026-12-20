import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function SparksBar({ pct, className = "svc-bar-track", fillClass = "svc-bar-fill" }) {
  const reduced = useReducedMotion();
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    const canvas = canvasRef.current;
    if (!track || !fill || !canvas || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const padY = 10;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = false;
    let lastTipX = fill.offsetWidth;
    const sparks = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = track.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = (height + padY * 2) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnSpark(tipX, burst = false) {
      const angle = (Math.random() - 0.5) * 1.9;
      const speed = burst ? 1.1 + Math.random() * 1.9 : 0.45 + Math.random() * 1.05;
      sparks.push({
        x: tipX - 2 + (Math.random() - 0.5) * 3,
        y: padY + height * 0.5 + (Math.random() - 0.5) * (height * 0.45),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.35 : 0.15),
        life: 1,
        decay: 0.045 + Math.random() * 0.04,
        size: 0.9 + Math.random() * 1.2,
      });
    }

    function frame() {
      if (!visible) return;
      ctx.clearRect(0, 0, width, height + padY * 2);

      const tipX = Math.max(4, Math.min(width, fill.offsetWidth));
      const delta = tipX - lastTipX;
      lastTipX = tipX;

      if (Math.abs(delta) > 0.8) {
        const count = delta > 0 ? 5 : 2;
        for (let i = 0; i < count; i++) spawnSpark(tipX, true);
      } else if (Math.random() < 0.38) {
        spawnSpark(tipX, false);
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.025;
        s.vx *= 0.95;
        s.life -= s.decay;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const alpha = Math.max(0, s.life);
        ctx.save();
        ctx.strokeStyle =
          s.life > 0.65
            ? `rgba(255, 251, 235, ${alpha})`
            : s.life > 0.3
              ? `rgba(253, 224, 71, ${alpha})`
              : `rgba(245, 158, 11, ${alpha})`;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.shadowColor = "rgba(251, 191, 36, 0.85)";
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 1.8, s.y - s.vy * 1.8);
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(frame);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(track);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(frame);
      } else {
        cancelAnimationFrame(rafId);
      }
    });
    io.observe(track);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  return (
    <div ref={trackRef} className={`${className} svc-sparks-wrap`}>
      <motion.div
        ref={fillRef}
        className={fillClass}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 180, damping: 24 }}
      />
      {!reduced && <canvas ref={canvasRef} className="svc-sparks-canvas" aria-hidden="true" />}
    </div>
  );
}
