/**
 * Generates high-DPI tall (1024 x 2560) HTML5 Canvas textures representing
 * 10 completely distinct, full-bleed multi-section dark-mode websites
 * (no browser chrome bar—pure website canvas for Curve Flow Carousel).
 */

const TEX_W = 1024;
const TEX_H = 2560;
const CHROME_H = 0;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawBrowserChrome() {
  // Full-bleed website cards without macOS chrome
}

function drawFooter(ctx, y, demo) {
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.fillRect(0, y, TEX_W, 240);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(0, y, TEX_W, 1);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText(demo.title, 56, y + 72);
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.font = "400 14px Inter, sans-serif";
  ctx.fillText(demo.tagline, 56, y + 102);

  ["Product", "Company", "Legal"].forEach((col, i) => {
    const cx = 560 + i * 145;
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 13px Inter, sans-serif";
    ctx.fillText(col, cx, y + 66);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = "400 13px Inter, sans-serif";
    ctx.fillText("Overview", cx, y + 98);
    ctx.fillText("Documentation", cx, y + 124);
    ctx.fillText("Contact", cx, y + 150);
  });

  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.font = "400 12px Inter, sans-serif";
  ctx.fillText(`© ${demo.year} ${demo.title}. All rights reserved.`, 56, y + 205);
}

/* 1. AI Studio: Centered Hero + Node Graph + Bento Grid + Pricing */
function drawAiStudio(ctx, demo) {
  // Minimal floating nav
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 18px Inter, sans-serif";
  ctx.fillText("NEXUS.AI", 56, 102);
  ctx.fillStyle = demo.accent;
  rr(ctx, TEX_W - 166, 80, 110, 34, 17);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 13px Inter, sans-serif";
  ctx.fillText("Start Free", TEX_W - 142, 102);

  // Hero
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(99,102,241,0.2)";
  rr(ctx, TEX_W / 2 - 95, 160, 190, 28, 14);
  ctx.fill();
  ctx.fillStyle = "#a5b4fc";
  ctx.font = "600 11px Inter, sans-serif";
  ctx.fillText("NEURAL ENGINE V4.2", TEX_W / 2, 178);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 58px Inter, sans-serif";
  ctx.fillText("Autonomous Creative", TEX_W / 2, 255);
  ctx.fillText("Pipelines at Scale", TEX_W / 2, 322);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 18px Inter, sans-serif";
  ctx.fillText(demo.tagline, TEX_W / 2, 368);
  ctx.textAlign = "left";

  // Node Canvas
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  rr(ctx, 56, 420, TEX_W - 112, 340, 18);
  ctx.fill();
  ctx.stroke();

  const nodes = [
    { x: 110, y: 560, label: "Prompt", c: "#6366f1" },
    { x: 410, y: 490, label: "Vision v4", c: "#8b5cf6" },
    { x: 410, y: 630, label: "Audio Synth", c: "#ec4899" },
    { x: 720, y: 560, label: "Edge API", c: "#10b981" },
  ];
  ctx.strokeStyle = "rgba(165,180,252,0.4)";
  ctx.lineWidth = 2;
  [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
  ].forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a].x + 150, nodes[a].y + 26);
    ctx.lineTo(nodes[b].x, nodes[b].y + 26);
    ctx.stroke();
  });
  nodes.forEach((n) => {
    ctx.fillStyle = "#121426";
    ctx.strokeStyle = n.c;
    rr(ctx, n.x, n.y, 150, 52, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "600 14px Inter, sans-serif";
    ctx.fillText(n.label, n.x + 22, n.y + 31);
  });

  // Section 2: Bento Grid
  ctx.fillStyle = "#fff";
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("Multi-modal orchestration", 56, 870);

  const bentos = [
    { x: 56, y: 910, w: 560, h: 250, t: "Visual Graph Builder", s: "Zero-boilerplate chaining across 40+ foundation models." },
    { x: 636, y: 910, w: 332, h: 250, t: "18ms Latency", s: "Global edge inference." },
    { x: 56, y: 1180, w: 332, h: 250, t: "Deterministic Evals", s: "Replay datasets on every commit." },
    { x: 408, y: 1180, w: 560, h: 250, t: "Enterprise SOC2 Vault", s: "Zero data retention & private VPC peering." },
  ];
  bentos.forEach((b) => {
    ctx.fillStyle = "rgba(99,102,241,0.06)";
    ctx.strokeStyle = "rgba(99,102,241,0.22)";
    rr(ctx, b.x, b.y, b.w, b.h, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "600 22px Inter, sans-serif";
    ctx.fillText(b.t, b.x + 28, b.y + 56);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "400 15px Inter, sans-serif";
    ctx.fillText(b.s, b.x + 28, b.y + 92);
  });

  // Section 3: Pricing Tiers
  ctx.fillStyle = "#fff";
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("Simple usage-based pricing", 56, 1550);
  [
    { name: "Starter", price: "$0", desc: "10k credits / mo" },
    { name: "Pro Studio", price: "$49", desc: "500k credits / mo", hi: true },
    { name: "Enterprise", price: "Custom", desc: "Dedicated GPU clusters" },
  ].forEach((p, i) => {
    const x = 56 + i * 310;
    ctx.fillStyle = p.hi ? "rgba(99,102,241,0.14)" : "rgba(255,255,255,0.03)";
    ctx.strokeStyle = p.hi ? "#6366f1" : "rgba(255,255,255,0.1)";
    rr(ctx, x, 1590, 290, 320, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#a5b4fc";
    ctx.font = "600 14px Inter, sans-serif";
    ctx.fillText(p.name, x + 28, 1640);
    ctx.fillStyle = "#fff";
    ctx.font = "700 42px Inter, sans-serif";
    ctx.fillText(p.price, x + 28, 1705);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "400 15px Inter, sans-serif";
    ctx.fillText(p.desc, x + 28, 1750);
  });

  drawFooter(ctx, 2320, demo);
}

/* 2. Fintech: Sidebar Dashboard + KPI Row + Area Chart + Ledger Table */
function drawFintech(ctx, demo) {
  // Left Sidebar inside webpage
  ctx.fillStyle = "rgba(255,255,255,0.025)";
  ctx.fillRect(0, CHROME_H, 220, TEX_H - CHROME_H);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(220, CHROME_H, 1, TEX_H - CHROME_H);

  ctx.fillStyle = "#10b981";
  ctx.font = "700 18px Inter, sans-serif";
  ctx.fillText("KINETIX", 32, 102);

  ["Overview", "Treasury", "Virtual Cards", "FX Desk", "Ledger", "Audit Logs"].forEach((item, i) => {
    if (i === 0) {
      ctx.fillStyle = "rgba(16,185,129,0.14)";
      rr(ctx, 20, 140, 180, 38, 8);
      ctx.fill();
    }
    ctx.fillStyle = i === 0 ? "#34d399" : "rgba(255,255,255,0.55)";
    ctx.font = "500 14px Inter, sans-serif";
    ctx.fillText(item, 36, 164 + i * 48);
  });

  // Main Dashboard Content
  ctx.fillStyle = "#fff";
  ctx.font = "700 38px Inter, sans-serif";
  ctx.fillText("Global Treasury Overview", 264, 122);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.font = "400 15px Inter, sans-serif";
  ctx.fillText(demo.tagline, 264, 152);

  // KPI cards
  [
    { l: "Total Liquidity", v: "$48.92M", d: "+14.2%" },
    { l: "Active Cards", v: "12,840", d: "+8.7%" },
    { l: "24h Volume", v: "$3.42M", d: "99.98%" },
  ].forEach((k, i) => {
    const x = 264 + i * 240;
    ctx.fillStyle = "rgba(16,185,129,0.07)";
    ctx.strokeStyle = "rgba(16,185,129,0.22)";
    rr(ctx, x, 190, 222, 124, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "500 13px Inter, sans-serif";
    ctx.fillText(k.l, x + 20, 222);
    ctx.fillStyle = "#fff";
    ctx.font = "700 28px Inter, sans-serif";
    ctx.fillText(k.v, x + 20, 264);
    ctx.fillStyle = "#34d399";
    ctx.font = "600 13px Inter, sans-serif";
    ctx.fillText(k.d, x + 20, 294);
  });

  // Big Area Chart
  ctx.fillStyle = "rgba(255,255,255,0.025)";
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  rr(ctx, 264, 344, 704, 340, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = "600 16px Inter, sans-serif";
  ctx.fillText("Net Cashflow (USD)", 292, 384);

  ctx.beginPath();
  ctx.moveTo(292, 620);
  [590, 560, 575, 510, 480, 505, 450, 420, 435, 395].forEach((py, idx) => {
    ctx.lineTo(292 + (idx + 1) * 64, py);
  });
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Virtual Card Showcase
  ctx.fillStyle = "#fff";
  ctx.font = "700 26px Inter, sans-serif";
  ctx.fillText("Corporate Card Controls", 264, 760);

  for (let i = 0; i < 2; i++) {
    const x = 264 + i * 360;
    const grad = ctx.createLinearGradient(x, 795, x + 335, 1000);
    grad.addColorStop(0, i === 0 ? "#064e3b" : "#18181b");
    grad.addColorStop(1, "#09090b");
    ctx.fillStyle = grad;
    ctx.strokeStyle = "rgba(16,185,129,0.35)";
    rr(ctx, x, 795, 335, 205, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#34d399";
    ctx.font = "600 12px monospace";
    ctx.fillText(i === 0 ? "TREASURY PLATINUM" : "CLOUD OPS VIRTUAL", x + 24, 835);
    ctx.fillStyle = "#fff";
    ctx.font = "600 20px monospace";
    ctx.fillText(i === 0 ? "•••• •••• •••• 4829" : "•••• •••• •••• 9104", x + 24, 920);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "500 13px Inter, sans-serif";
    ctx.fillText(i === 0 ? "Limit: $250,000 / mo" : "Limit: $45,000 / mo", x + 24, 965);
  }

  // Live Settlement Ledger Table
  ctx.fillStyle = "#fff";
  ctx.font = "700 26px Inter, sans-serif";
  ctx.fillText("Recent Settlements", 264, 1080);

  for (let r = 0; r < 8; r++) {
    const ry = 1120 + r * 72;
    ctx.fillStyle = r % 2 === 0 ? "rgba(255,255,255,0.03)" : "transparent";
    rr(ctx, 264, ry, 704, 56, 8);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "500 14px Inter, sans-serif";
    ctx.fillText(["Stripe EU Settlement", "AWS Cloud Billing", "Tokyo FX Wire", "London Treasury", "Payroll Batch #42", "Mercury Clearing", "Zurich Custody", "Singapore Payout"][r], 284, ry + 34);
    ctx.fillStyle = "#34d399";
    ctx.font = "600 14px monospace";
    ctx.fillText(["+$420,000", "-$18,420", "+$1,240,000", "+$890,500", "-$312,000", "+$154,200", "+$2,100,000", "-$64,800"][r], 800, ry + 34);
  }

  drawFooter(ctx, 2320, demo);
}

/* 3. Architecture: Editorial Serif Magazine + Asymmetric Gallery + Monograph */
function drawArchitecture(ctx, demo) {
  ctx.fillStyle = "#f59e0b";
  ctx.font = "600 12px Inter, sans-serif";
  ctx.fillText("MONOLITH ATELIER — KYOTO / ZURICH", 56, 102);

  ctx.fillStyle = "#fff";
  ctx.font = "700 68px Georgia, serif";
  ctx.fillText("Concrete,", 56, 220);
  ctx.fillText("Light & Void.", 56, 298);

  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 17px Inter, sans-serif";
  ctx.fillText(demo.tagline, 56, 354);

  // Brutalist architectural composition
  ctx.fillStyle = "#1c1917";
  ctx.fillRect(540, 140, 428, 560);
  ctx.fillStyle = "#292524";
  ctx.fillRect(580, 190, 200, 380);
  ctx.fillStyle = "rgba(245,158,11,0.22)";
  ctx.fillRect(720, 270, 210, 340);

  // Project Gallery Stack
  const projects = [
    { num: "01", title: "Kyoto Cliff House", loc: "2025 • Board-formed Concrete" },
    { num: "02", title: "Oslo Timber Pavilion", loc: "2026 • Charred Cedar & Glass" },
    { num: "03", title: "Zurich Art Sanctuary", loc: "2026 • Limestone & Daylight" },
  ];
  projects.forEach((p, i) => {
    const py = 780 + i * 470;
    ctx.fillStyle = "#171412";
    ctx.strokeStyle = "rgba(245,158,11,0.22)";
    rr(ctx, 56, py, TEX_W - 112, 410, 4);
    ctx.fill();
    ctx.stroke();

    // Geometric sculpture inside each project card
    ctx.fillStyle = "rgba(245,158,11,0.12)";
    ctx.fillRect(96 + i * 40, py + 50, 380, 260);
    ctx.fillStyle = "#292524";
    ctx.fillRect(220, py + 90, 280, 240);

    ctx.fillStyle = "#f59e0b";
    ctx.font = "600 13px Inter, sans-serif";
    ctx.fillText(`PROJECT ${p.num}`, 580, py + 150);
    ctx.fillStyle = "#fff";
    ctx.font = "700 34px Georgia, serif";
    ctx.fillText(p.title, 580, py + 205);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "400 15px Inter, sans-serif";
    ctx.fillText(p.loc, 580, py + 245);
  });

  drawFooter(ctx, 2320, demo);
}

/* 4. Spatial Audio: Centered Hardware Hero + Waveform + Acoustic Specs */
function drawAudio(ctx, demo) {
  ctx.textAlign = "center";
  ctx.fillStyle = "#f472b6";
  ctx.font = "600 12px Inter, sans-serif";
  ctx.fillText("VELOCE ACOUSTICS • 24-BIT / 192KHZ", TEX_W / 2, 130);
  ctx.fillStyle = "#fff";
  ctx.font = "700 60px Inter, sans-serif";
  ctx.fillText("Pure Studio Resonance", TEX_W / 2, 210);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 18px Inter, sans-serif";
  ctx.fillText(demo.tagline, TEX_W / 2, 255);
  ctx.textAlign = "left";

  // Waveform
  for (let i = 0; i < 42; i++) {
    const norm = Math.sin((i / 42) * Math.PI);
    const bh = 36 + norm * 190 * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.7)));
    const x = 92 + i * 20;
    const y = 440 - bh / 2;
    const g = ctx.createLinearGradient(x, y, x, y + bh);
    g.addColorStop(0, "#ec4899");
    g.addColorStop(1, "#8b5cf6");
    ctx.fillStyle = g;
    rr(ctx, x, y, 12, bh, 6);
    ctx.fill();
  }

  // Speaker Cross-Section / Rings
  ctx.beginPath();
  ctx.arc(TEX_W / 2, 920, 210, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(236,72,153,0.35)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(TEX_W / 2, 920, 140, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(139,92,246,0.5)";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(TEX_W / 2, 920, 62, 0, Math.PI * 2);
  ctx.fillStyle = "#ec4899";
  ctx.fill();

  // Acoustic Spec Rows
  const specs = [
    ["Frequency Response", "18 Hz — 42,000 Hz (±0.8 dB)"],
    ["Dynamic Range", "134 dB A-weighted"],
    ["Amplification", "Tri-amped 1,200W Class-A/D Hybrid"],
    ["Room Calibration", "64-bit Spatial Impulse DSP"],
  ];
  specs.forEach(([k, v], i) => {
    const y = 1280 + i * 110;
    ctx.fillStyle = "rgba(255,255,255,0.03)";
    rr(ctx, 80, y, TEX_W - 160, 82, 12);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "500 16px Inter, sans-serif";
    ctx.fillText(k, 112, y + 48);
    ctx.fillStyle = "#fff";
    ctx.font = "600 18px Inter, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(v, TEX_W - 112, y + 48);
    ctx.textAlign = "left";
  });

  // Studio Testimonials
  ctx.fillStyle = "#fff";
  ctx.font = "700 30px Inter, sans-serif";
  ctx.fillText("Trusted by mastering rooms", 80, 1840);
  ["Abbey Road Studio B", "Berlin Sound Lab", "Tokyo Mastering"].forEach((s, i) => {
    const x = 80 + i * 296;
    ctx.fillStyle = "rgba(236,72,153,0.08)";
    ctx.strokeStyle = "rgba(236,72,153,0.25)";
    rr(ctx, x, 1885, 274, 210, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f472b6";
    ctx.font = "600 14px Inter, sans-serif";
    ctx.fillText(s, x + 24, 1930);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "400 14px Inter, sans-serif";
    ctx.fillText("“Unmatched transient clarity.”", x + 24, 1975);
  });

  drawFooter(ctx, 2320, demo);
}

/* 5. Orbit Edge Cloud: CLI Terminal + Global PoP Map + Benchmarks */
function drawDevtools(ctx, demo) {
  ctx.fillStyle = "#22d3ee";
  ctx.font = "600 14px monospace";
  ctx.fillText("$ orbit deploy --regions=global", 56, 120);

  ctx.fillStyle = "#fff";
  ctx.font = "700 56px Inter, sans-serif";
  ctx.fillText("Compute at the edge.", 56, 196);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 18px Inter, sans-serif";
  ctx.fillText(demo.tagline, 56, 238);

  // Terminal window
  ctx.fillStyle = "#040a0e";
  ctx.strokeStyle = "rgba(6,182,212,0.35)";
  rr(ctx, 56, 285, TEX_W - 112, 340, 14);
  ctx.fill();
  ctx.stroke();

  const lines = [
    ["✓  Bundled edge worker in 142ms", "#34d399"],
    ["✓  Propagated to 42 global PoPs (iad, fra, nrt, sin)", "#22d3ee"],
    ["✓  TLS 1.3 & Anycast routing active", "#a5f3fc"],
    ["   Latency p99: 11.4ms  |  Cold start: 0ms", "#94a3b8"],
    ["   Live: https://edge.orbit.demo", "#ffffff"],
  ];
  ctx.font = "500 16px Menlo, monospace";
  lines.forEach(([t, c], i) => {
    ctx.fillStyle = c;
    ctx.fillText(t, 92, 355 + i * 50);
  });

  // Latency Benchmark Bars
  ctx.fillStyle = "#fff";
  ctx.font = "700 30px Inter, sans-serif";
  ctx.fillText("Cold Start Benchmark (ms)", 56, 730);
  [
    { name: "Orbit Isolate", val: "0.4ms", w: 40, c: "#06b6d4" },
    { name: "Standard Serverless", val: "380ms", w: 420, c: "#334155" },
    { name: "Container Lambda", val: "840ms", w: 740, c: "#1e293b" },
  ].forEach((b, i) => {
    const y = 775 + i * 95;
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "500 15px Inter, sans-serif";
    ctx.fillText(b.name, 56, y);
    ctx.fillStyle = b.c;
    rr(ctx, 56, y + 14, b.w, 32, 8);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText(b.val, 72 + b.w, y + 36);
  });

  // Code SDK Snippet
  ctx.fillStyle = "#fff";
  ctx.font = "700 30px Inter, sans-serif";
  ctx.fillText("Zero-config TypeScript SDK", 56, 1180);
  ctx.fillStyle = "#040a0e";
  ctx.strokeStyle = "rgba(6,182,212,0.25)";
  rr(ctx, 56, 1220, TEX_W - 112, 360, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#67e8f9";
  ctx.font = "500 16px Menlo, monospace";
  [
    "export default async function handler(req: Request) {",
    "  const region = req.headers.get('x-orbit-pop');",
    "  const data = await orbit.kv.get('session:active');",
    "  return Response.json({ region, ok: true, data });",
    "}",
  ].forEach((code, i) => {
    ctx.fillText(code, 92, 1295 + i * 48);
  });

  drawFooter(ctx, 2320, demo);
}

/* 6. Solstice Archive: Minimal Luxury Fashion Lookbook */
function drawCommerce(ctx, demo) {
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.font = "500 12px Inter, sans-serif";
  ctx.fillText("AUTUMN / WINTER 2026", 56, 110);
  ctx.fillStyle = "#fff";
  ctx.font = "700 64px Inter, sans-serif";
  ctx.fillText("SOLSTICE ARCHIVE", 56, 185);

  // Lookbook Grid 2 rows of 3
  const items = [
    ["01 / GORE-TEX SHELL", "$680"],
    ["02 / MODULAR CARGO", "$420"],
    ["03 / CARBON RUNNER", "$340"],
    ["04 / ALPINE PARKA", "$890"],
    ["05 / MERINO KNIT", "$290"],
    ["06 / TITANIUM FLASK", "$120"],
  ];
  items.forEach(([name, price], i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 56 + col * 310;
    const y = 240 + row * 470;
    ctx.fillStyle = "#18181b";
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    rr(ctx, x, y, 290, 420, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.beginPath();
    ctx.arc(x + 145, y + 170, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.font = "600 14px Inter, sans-serif";
    ctx.fillText(name, x + 22, y + 350);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillText(price, x + 22, y + 380);
  });

  // Editorial Manifesto Banner
  ctx.fillStyle = "#141417";
  rr(ctx, 56, 1240, TEX_W - 112, 340, 12);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "700 36px Inter, sans-serif";
  ctx.fillText("Engineered for alpine extremes.", 104, 1360);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 17px Inter, sans-serif";
  ctx.fillText("3-layer seam-taped membranes with NFC-verified provenance.", 104, 1410);

  drawFooter(ctx, 2320, demo);
}

/* 7. Lumen Quantum: Orbital Physics + Research Papers + Benchmarks */
function drawQuantum(ctx, demo) {
  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 12px Inter, sans-serif";
  ctx.fillText("PHOTONIC PROCESSOR • 1,024 QUBITS", 56, 120);
  ctx.fillStyle = "#fff";
  ctx.font = "700 54px Inter, sans-serif";
  ctx.fillText("Simulate matter", 56, 190);
  ctx.fillText("at quantum scale.", 56, 255);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 18px Inter, sans-serif";
  ctx.fillText(demo.tagline, 56, 305);

  // Orbital rings
  const cx = 740;
  const cy = 370;
  [180, 130, 80].forEach((r, idx) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.45, idx * 0.55, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(56,189,248,0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fillStyle = "#38bdf8";
  ctx.fill();

  // Molecular Solver Section
  ctx.fillStyle = "#fff";
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("Active Research Domains", 56, 680);
  ["Battery Electrolytes", "Carbon Capture", "Protein Folding", "Photonic Routing"].forEach((d, i) => {
    const y = 730 + i * 145;
    ctx.fillStyle = "rgba(56,189,248,0.06)";
    ctx.strokeStyle = "rgba(56,189,248,0.22)";
    rr(ctx, 56, y, TEX_W - 112, 115, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 13px monospace";
    ctx.fillText(`0${i + 1}`, 88, y + 48);
    ctx.fillStyle = "#fff";
    ctx.font = "600 22px Inter, sans-serif";
    ctx.fillText(d, 140, y + 52);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "400 14px Inter, sans-serif";
    ctx.fillText("99.94% gate fidelity • 420x classical speedup", 140, y + 84);
  });

  drawFooter(ctx, 2320, demo);
}

/* 8. Atelier Forma: 3D Motion Studio Showreel + Wireframes */
function drawMotion3D(ctx, demo) {
  ctx.textAlign = "center";
  ctx.fillStyle = "#c084fc";
  ctx.font = "600 12px Inter, sans-serif";
  ctx.fillText("REAL-TIME WEBGL & BRAND SYSTEMS", TEX_W / 2, 120);
  ctx.fillStyle = "#fff";
  ctx.font = "700 60px Inter, sans-serif";
  ctx.fillText("Sculpting Light", TEX_W / 2, 200);
  ctx.fillText("in 120 FPS", TEX_W / 2, 270);
  ctx.textAlign = "left";

  // 3 Prism cards
  for (let i = 0; i < 3; i++) {
    const x = 56 + i * 310;
    const g = ctx.createLinearGradient(x, 340, x + 290, 680);
    g.addColorStop(0, "rgba(168,85,247,0.25)");
    g.addColorStop(1, "rgba(16,8,24,0.9)");
    ctx.fillStyle = g;
    ctx.strokeStyle = "rgba(192,132,252,0.3)";
    rr(ctx, x, 340, 290, 340, 16);
    ctx.fill();
    ctx.stroke();

    const dx = x + 145;
    const dy = 485;
    ctx.strokeStyle = "#d8b4fe";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(dx, dy - 70);
    ctx.lineTo(dx + 60, dy);
    ctx.lineTo(dx, dy + 70);
    ctx.lineTo(dx - 60, dy);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = "#fff";
    ctx.font = "600 16px Inter, sans-serif";
    ctx.fillText(["GLSL Refraction", "Kinetic Type", "Spatial Shaders"][i], x + 24, 645);
  }

  // Case Studies List
  ctx.fillStyle = "#fff";
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("Selected Flagship Launches", 56, 800);
  ["Polestar Interactive", "Teenage Engineering", "Nothing OS Motion", "Figma Config Stage"].forEach((c, i) => {
    const y = 850 + i * 165;
    ctx.fillStyle = "rgba(255,255,255,0.03)";
    ctx.strokeStyle = "rgba(168,85,247,0.2)";
    rr(ctx, 56, y, TEX_W - 112, 130, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "600 24px Inter, sans-serif";
    ctx.fillText(c, 92, y + 60);
    ctx.fillStyle = "#c084fc";
    ctx.font = "500 14px Inter, sans-serif";
    ctx.fillText("WebGL • Custom Shaders • 2026", 92, y + 95);
  });

  drawFooter(ctx, 2320, demo);
}

/* 9. Aegis ZeroTrust: Cybersecurity Threat Matrix + Cluster Logs */
function drawSecurity(ctx, demo) {
  ctx.fillStyle = "#f87171";
  ctx.font = "600 12px monospace";
  ctx.fillText("SHIELD STATUS: ACTIVE • ZERO TRUST MESH", 56, 120);
  ctx.fillStyle = "#fff";
  ctx.font = "700 54px Inter, sans-serif";
  ctx.fillText("Autonomous Threat", 56, 195);
  ctx.fillText("Containment.", 56, 260);

  // Cluster Table
  ctx.fillStyle = "rgba(239,68,68,0.06)";
  ctx.strokeStyle = "rgba(239,68,68,0.28)";
  rr(ctx, 56, 320, TEX_W - 112, 340, 14);
  ctx.fill();
  ctx.stroke();

  const rows = [
    "01  CLUSTER-US-EAST   mTLS Verified   2.1ms   0 Anomalies",
    "02  CLUSTER-EU-WEST   eBPF Active     1.8ms   0 Anomalies",
    "03  EDGE-GATEWAY-09   DDoS Mitigated  3.0ms   14,200 Blocked",
    "04  VAULT-SECRETS     HSM Locked      0.9ms   Rotated 4m ago",
  ];
  ctx.font = "500 16px Menlo, monospace";
  rows.forEach((r, i) => {
    ctx.fillStyle = i === 2 ? "#fca5a5" : "#e4e4e7";
    ctx.fillText(r, 92, 395 + i * 62);
  });

  // Defense Layers
  ctx.fillStyle = "#fff";
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("Zero-Trust Defense Layers", 56, 780);
  ["eBPF Kernel Sensors", "Ephemeral mTLS Mesh", "Automated Isolation"].forEach((t, i) => {
    const y = 830 + i * 170;
    ctx.fillStyle = "rgba(239,68,68,0.05)";
    ctx.strokeStyle = "rgba(239,68,68,0.2)";
    rr(ctx, 56, y, TEX_W - 112, 140, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f87171";
    ctx.font = "700 13px monospace";
    ctx.fillText(`LAYER 0${i + 1}`, 92, y + 48);
    ctx.fillStyle = "#fff";
    ctx.font = "600 24px Inter, sans-serif";
    ctx.fillText(t, 92, y + 88);
  });

  drawFooter(ctx, 2320, demo);
}

/* 10. Volta Hyperion: Electric Mobility Telemetry & Specs */
function drawMobility(ctx, demo) {
  ctx.fillStyle = "#a3e635";
  ctx.font = "600 12px Inter, sans-serif";
  ctx.fillText("SOLID-STATE GRAND TOURER • 2026", 56, 120);
  ctx.fillStyle = "#fff";
  ctx.font = "700 62px Inter, sans-serif";
  ctx.fillText("VOLTA HYPERION", 56, 198);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 18px Inter, sans-serif";
  ctx.fillText(demo.tagline, 56, 240);

  // Aerodynamic Silhouette
  ctx.beginPath();
  ctx.moveTo(80, 470);
  ctx.bezierCurveTo(250, 320, 620, 310, 940, 450);
  ctx.strokeStyle = "#84cc16";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Telemetry Cards
  [
    ["940 km", "WLTP RANGE"],
    ["1.9 s", "0–100 KM/H"],
    ["10 min", "FAST CHARGE"],
  ].forEach(([val, lbl], i) => {
    const x = 56 + i * 310;
    ctx.fillStyle = "rgba(132,204,22,0.08)";
    ctx.strokeStyle = "rgba(132,204,22,0.28)";
    rr(ctx, x, 540, 290, 140, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "700 34px Inter, sans-serif";
    ctx.fillText(val, x + 26, 602);
    ctx.fillStyle = "#a3e635";
    ctx.font = "600 12px Inter, sans-serif";
    ctx.fillText(lbl, x + 26, 638);
  });

  // Powertrain Breakdown
  ctx.fillStyle = "#fff";
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("Tri-Motor Vectoring Architecture", 56, 800);
  ["1,420 HP Peak Output", "0.19 Cd Active Aero", "Ultra-Wide Cockpit OS"].forEach((f, i) => {
    const y = 850 + i * 170;
    ctx.fillStyle = "rgba(132,204,22,0.05)";
    ctx.strokeStyle = "rgba(132,204,22,0.22)";
    rr(ctx, 56, y, TEX_W - 112, 138, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#a3e635";
    ctx.font = "600 13px monospace";
    ctx.fillText(`SPEC 0${i + 1}`, 92, y + 48);
    ctx.fillStyle = "#fff";
    ctx.font = "600 24px Inter, sans-serif";
    ctx.fillText(f, 92, y + 92);
  });

  drawFooter(ctx, 2320, demo);
}

export function createDemoWebsiteCanvas(demo) {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = demo.bg || "#09090b";
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Subtle radial accent glow
  const glow = ctx.createRadialGradient(TEX_W * 0.72, 260, 20, TEX_W * 0.72, 260, 620);
  glow.addColorStop(0, `${demo.accent}2e`);
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  switch (demo.layout) {
    case "ai-studio":
      drawAiStudio(ctx, demo);
      break;
    case "fintech":
      drawFintech(ctx, demo);
      break;
    case "architecture":
      drawArchitecture(ctx, demo);
      break;
    case "audio":
      drawAudio(ctx, demo);
      break;
    case "devtools":
      drawDevtools(ctx, demo);
      break;
    case "quantum":
      drawQuantum(ctx, demo);
      break;
    case "motion3d":
      drawMotion3D(ctx, demo);
      break;
    case "security":
      drawSecurity(ctx, demo);
      break;
    case "mobility":
      drawMobility(ctx, demo);
      break;
    case "commerce":
    default:
      drawCommerce(ctx, demo);
      break;
  }

  // Pinned browser chrome at top 48px
  drawBrowserChrome(ctx, demo);

  // Crisp outer border
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, TEX_W - 2, TEX_H - 2);

  return canvas;
}
