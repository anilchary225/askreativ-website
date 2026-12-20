import {redirects} from "../client/src/site/seo.config.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", theme: "dark" });
});

// Demo websites for the Hero Curve Flow Carousel
const DEMO_WEBSITES = [
  {
    id: "nexus-ai",
    title: "Nexus AI Studio",
    category: "AI & SaaS Platform",
    url: "https://nexus-ai.demo",
    year: "2026",
    accent: "#6366f1",
    bg: "#0b0d17",
    tagline: "Autonomous creative workflows at scale",
    layout: "ai-studio",
    animationStyle: "stagger-nodes",
    stats: [
      { label: "Model Throughput", value: "1.4M tok/s" },
      { label: "Pipeline Latency", value: "18ms" },
      { label: "Active Teams", value: "24,000+" },
    ],
    features: [
      { title: "Visual Node Graph", desc: "Chain vision, audio, and reasoning models with zero boilerplate." },
      { title: "Deterministic Eval", desc: "Replay production prompts against versioned datasets automatically." },
      { title: "Edge Deployment", desc: "Ship multi-modal endpoints globally in a single click." },
    ],
  },
  {
    id: "kinetix-pay",
    title: "Kinetix Treasury",
    category: "Fintech Dashboard",
    url: "https://kinetix.demo",
    year: "2026",
    accent: "#10b981",
    bg: "#071310",
    tagline: "Real-time global liquidity & card rails",
    layout: "fintech",
    animationStyle: "counter-bars",
    stats: [
      { label: "Total Liquidity", value: "$48.9M" },
      { label: "Virtual Cards", value: "12,840" },
      { label: "Settlement Uptime", value: "99.98%" },
    ],
    features: [
      { title: "Instant Multi-Currency", desc: "Move capital across 38 currencies with programmable FX rules." },
      { title: "Automated Controls", desc: "Enforce per-card spend limits and real-time merchant locks." },
      { title: "Audit-Ready Ledger", desc: "Double-entry reconciliation streamed directly to your warehouse." },
    ],
  },
  {
    id: "monolith-arch",
    title: "Monolith Atelier",
    category: "Architecture & Spatial",
    url: "https://monolith.demo",
    year: "2026",
    accent: "#f59e0b",
    bg: "#12100c",
    tagline: "Brutalist residential & cultural spaces",
    layout: "architecture",
    animationStyle: "editorial-reveal",
    stats: [
      { label: "Built Works", value: "42" },
      { label: "Design Awards", value: "19" },
      { label: "Studios", value: "Kyoto / Zurich" },
    ],
    features: [
      { title: "Material Honesty", desc: "Board-formed concrete, weathered bronze, and natural daylight." },
      { title: "Spatial Acoustics", desc: "Calibrated volumes engineered for quiet contemplation." },
      { title: "Net-Zero Envelope", desc: "Passive thermal mass paired with geothermal climate loops." },
    ],
  },
  {
    id: "veloce-audio",
    title: "Veloce Spatial",
    category: "Audio & Hardware",
    url: "https://veloce.demo",
    year: "2026",
    accent: "#ec4899",
    bg: "#140912",
    tagline: "Lossless studio acoustics reimagined",
    layout: "audio",
    animationStyle: "waveform-pulse",
    stats: [
      { label: "Sample Rate", value: "192 kHz" },
      { label: "Dynamic Range", value: "134 dB" },
      { label: "THD+N", value: "0.0002%" },
    ],
    features: [
      { title: "Planar Ribbon Drivers", desc: "Zero-breakup transient response across the full audible spectrum." },
      { title: "Room Calibration DSP", desc: "64-bit spatial correction mapped to your studio geometry." },
      { title: "Machined Enclosure", desc: "CNC-milled anodized aluminum chassis with zero resonance." },
    ],
  },
  {
    id: "orbit-cloud",
    title: "Orbit Edge Cloud",
    category: "Developer Infrastructure",
    url: "https://orbit.demo",
    year: "2026",
    accent: "#06b6d4",
    bg: "#071216",
    tagline: "Zero-cold-start compute in 42 regions",
    layout: "devtools",
    animationStyle: "terminal-cascade",
    stats: [
      { label: "Global PoPs", value: "42" },
      { label: "P99 Latency", value: "11.4ms" },
      { label: "Cold Start", value: "0ms" },
    ],
    features: [
      { title: "Isolate Runtime", desc: "Spin up sandboxed V8 & Wasm workers in under 400 microseconds." },
      { title: "Anycast Routing", desc: "Automatic traffic steering to the healthiest nearby edge node." },
      { title: "Live Tail Telemetry", desc: "Sub-second structured logs and distributed traces out of the box." },
    ],
  },
  {
    id: "solstice-wear",
    title: "Solstice Archive",
    category: "Luxury Commerce",
    url: "https://solstice.demo",
    year: "2026",
    accent: "#e4e4e7",
    bg: "#0e0e10",
    tagline: "Technical outerwear & seasonal drops",
    layout: "commerce",
    animationStyle: "lookbook-slide",
    stats: [
      { label: "Archive Pieces", value: "120" },
      { label: "Waterproof Rating", value: "28,000mm" },
      { label: "Drop Edition", value: "AW26" },
    ],
    features: [
      { title: "3-Layer Membrane", desc: "Seam-taped weatherproofing engineered for alpine conditions." },
      { title: "Modular Hardware", desc: "Magnetic Fidlock closures and articulated storm hoods." },
      { title: "Numbered Releases", desc: "Each garment carries an NFC-verified provenance tag." },
    ],
  },
  {
    id: "lumen-labs",
    title: "Lumen Quantum",
    category: "Deep Tech & Research",
    url: "https://lumen-labs.demo",
    year: "2026",
    accent: "#38bdf8",
    bg: "#060d18",
    tagline: "Photonic simulation & molecular modeling",
    layout: "quantum",
    animationStyle: "stagger-nodes",
    stats: [
      { label: "Logical Qubits", value: "1,024" },
      { label: "Gate Fidelity", value: "99.94%" },
      { label: "Sim Speedup", value: "420x" },
    ],
    features: [
      { title: "Photonic Mesh", desc: "Room-temperature optical interconnects with ultra-low decoherence." },
      { title: "Molecular Solver", desc: "Accelerate catalyst discovery and battery chemistry modeling." },
      { title: "Python SDK", desc: "Submit hybrid quantum-classical circuits from any notebook." },
    ],
  },
  {
    id: "atelier-3d",
    title: "Atelier Forma",
    category: "3D Motion Studio",
    url: "https://forma.demo",
    year: "2026",
    accent: "#a855f7",
    bg: "#100818",
    tagline: "Real-time WebGL & brand systems",
    layout: "motion3d",
    animationStyle: "scale-reveal",
    stats: [
      { label: "Frame Target", value: "120 FPS" },
      { label: "Brand Launches", value: "64" },
      { label: "Shader Library", value: "180+" },
    ],
    features: [
      { title: "Custom GLSL Shaders", desc: "Bespoke procedural lighting, refraction, and kinetic typography." },
      { title: "Interactive 3D", desc: "Lightweight glTF pipelines tuned for mobile and desktop GPUs." },
      { title: "Design Systems", desc: "Motion tokens that unify product UI and marketing flagships." },
    ],
  },
  {
    id: "aegis-sec",
    title: "Aegis ZeroTrust",
    category: "Cybersecurity",
    url: "https://aegis.demo",
    year: "2026",
    accent: "#ef4444",
    bg: "#14080a",
    tagline: "Autonomous threat detection & mesh defense",
    layout: "security",
    animationStyle: "terminal-cascade",
    stats: [
      { label: "Threats Blocked", value: "9.8B/day" },
      { label: "Response Time", value: "2.1ms" },
      { label: "SOC2 / ISO", value: "Verified" },
    ],
    features: [
      { title: "eBPF Kernel Sensors", desc: "Zero-overhead syscall inspection across Kubernetes clusters." },
      { title: "Identity Mesh", desc: "Short-lived mTLS certificates rotated every 15 minutes." },
      { title: "Automated Containment", desc: "Isolate compromised workloads before lateral movement occurs." },
    ],
  },
  {
    id: "volta-ev",
    title: "Volta Hyperion",
    category: "Electric Mobility",
    url: "https://volta.demo",
    year: "2026",
    accent: "#84cc16",
    bg: "#0a1207",
    tagline: "Solid-state grand tourer & telemetry OS",
    layout: "mobility",
    animationStyle: "counter-bars",
    stats: [
      { label: "WLTP Range", value: "940 km" },
      { label: "0–100 km/h", value: "1.9s" },
      { label: "Fast Charge", value: "10 min" },
    ],
    features: [
      { title: "Tri-Motor Torque", desc: "Independent vectoring across every wheel at 1,000 Hz." },
      { title: "Carbon Monocoque", desc: "Aerodynamic drag coefficient of 0.19 Cd with active aero." },
      { title: "Cockpit OS", desc: "Ultra-wide OLED telemetry with predictive route charging." },
    ],
  },
];

app.get("/api/demos", (_req, res) => {
  res.json(DEMO_WEBSITES);
});

// Resolve canonical, extensionless routes before serving files.
if (process.env.NODE_ENV === "production") {
  const dist = path.resolve(__dirname, "../client/dist");
  app.get("*", (req,res,next)=>{
    const clean=req.path.replace(/\/index\.html$/,"").replace(/\.html$/,"").replace(/\/+$/,"")||"/";
    const query=req.originalUrl.slice(req.path.length);
    if(Object.hasOwn(redirects,clean)){
      const [base,hash]=redirects[clean].split("#");
      return res.redirect(301,base+query+(hash?"#"+hash:""));
    }
    if(clean!==req.path && /^\/[a-z0-9-]*$/.test(clean))return res.redirect(301,clean+query);
    if(clean==="/404")return res.status(404).sendFile(path.join(dist,"404.html"));
    next();
  });
  app.use(express.static(dist,{extensions:["html"],redirect:false}));
  app.use((_req,res)=>res.status(404).sendFile(path.join(dist,"404.html")));
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
