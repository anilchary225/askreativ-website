import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "./Theme";

const GLYPHS = "0123456789ASK+*:.#";

export default function DigitFireCanvas() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  const { night } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let grid = [];
    let rafId = 0;
    let visible = false;
    let lastTick = 0;
    const cell = 13;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.max(1, Math.ceil(width / cell));
      rows = Math.max(1, Math.ceil(height / cell));
      grid = new Float32Array(cols * rows);
      for (let x = 0; x < cols; x++) {
        grid[(rows - 1) * cols + x] = 0.75 + Math.random() * 0.25;
      }
      drawFrame();
    }

    function stepFire() {
      for (let x = 0; x < cols; x++) {
        grid[(rows - 1) * cols + x] = 0.55 + Math.random() * 0.45;
      }
      for (let y = 0; y < rows - 1; y++) {
        for (let x = 0; x < cols; x++) {
          const below = grid[(y + 1) * cols + x];
          const left = grid[(y + 1) * cols + Math.max(0, x - 1)];
          const right = grid[(y + 1) * cols + Math.min(cols - 1, x + 1)];
          const decay = 0.08 + Math.random() * 0.16;
          grid[y * cols + x] = Math.max(0, (below * 0.55 + left * 0.22 + right * 0.23) - decay);
        }
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "600 11px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const heat = grid[y * cols + x];
          if (heat < 0.08) continue;

          const px = x * cell + cell * 0.5;
          const py = y * cell + cell * 0.5;
          const idx = Math.min(
            GLYPHS.length - 1,
            Math.floor(((heat * 17 + x * 3 + y * 7) % 1) * GLYPHS.length)
          );
          const char = GLYPHS[Math.abs(idx)];

          if (night) {
            if (heat > 0.78) ctx.fillStyle = `rgba(255, 224, 150, ${heat * 0.52})`;
            else if (heat > 0.45) ctx.fillStyle = `rgba(242, 94, 35, ${heat * 0.55})`;
            else ctx.fillStyle = `rgba(195, 52, 22, ${heat * 0.42})`;
          } else {
            if (heat > 0.7) ctx.fillStyle = `rgba(242, 94, 35, ${heat * 0.26})`;
            else ctx.fillStyle = `rgba(34, 61, 150, ${heat * 0.18})`;
          }

          ctx.fillText(char, px, py);
        }
      }
    }

    function loop(now) {
      if (!visible || reduced) return;
      if (now - lastTick > 75) {
        stepFire();
        drawFrame();
        lastTick = now;
      }
      rafId = requestAnimationFrame(loop);
    }

    resize();
    if (reduced) {
      for (let i = 0; i < 12; i++) stepFire();
      drawFrame();
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(rafId);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [night, reduced]);

  return <canvas ref={canvasRef} className="footer-digit-fire" aria-hidden="true" />;
}
