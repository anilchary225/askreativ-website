import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function GradientMotionBg({ colors = ["#223d96", "#f25e23", "#6d28d9"] }) {
  const reduced = useReducedMotion();
  const [c1, c2, c3] = colors;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 45, damping: 18, mass: 0.8 });
  const py = useSpring(rawY, { stiffness: 45, damping: 18, mass: 0.8 });
  const pxInv = useSpring(rawX, { stiffness: 35, damping: 20, mass: 1 });
  const pyInv = useSpring(rawY, { stiffness: 35, damping: 20, mass: 1 });

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    function handleMove(e) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rawX.set(nx * 34);
      rawY.set(ny * 26);
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [reduced, rawX, rawY]);

  return (
    <div className="gradient-motion-bg" aria-hidden="true">
      <motion.span
        className="gm-blob gm-blob-1"
        style={{ background: c1, x: reduced ? 0 : px, y: reduced ? 0 : py }}
        animate={
          reduced
            ? undefined
            : { scale: [1, 1.14, 0.95, 1] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="gm-blob gm-blob-2"
        style={{
          background: c2,
          x: reduced ? 0 : pxInv,
          y: reduced ? 0 : pyInv,
          translateX: "-10px",
        }}
        animate={
          reduced
            ? undefined
            : { scale: [1, 0.92, 1.12, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="gm-blob gm-blob-3"
        style={{ background: c3, x: reduced ? 0 : px, y: reduced ? 0 : pyInv }}
        animate={
          reduced
            ? undefined
            : { scale: [1, 1.1, 0.96, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
