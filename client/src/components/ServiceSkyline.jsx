import { memo, useCallback, useLayoutEffect, useRef, useState } from "react";
import CampusStreets, { StreetLayer } from "./CampusStreets";

const services = [
  { id: "marketing", name: "Digital marketing", short: "Marketing", description: "Campaigns built to grow reach, brand awareness, and qualified leads.", x: 132, y: 244, hue: "coral", icon: "↗", floors: 5, width: 44, style: "media" },
  { id: "automation", name: "AI automation", short: "AI automation", description: "Practical automation for workflows, lead management, and customer conversations.", x: 344, y: 188, hue: "blue", icon: "✳", floors: 9, width: 36, style: "tower", glass: "ai" },
  { id: "seo", name: "SEO services", short: "SEO", description: "Improve search visibility and bring more of the right organic traffic to your business.", x: 856, y: 151, hue: "gold", icon: "⌕", floors: 4, width: 49, style: "terrace", glass: "seo" },
  { id: "web", name: "Website development", short: "Websites", description: "Fast, modern websites designed around a clear customer journey.", x: 1068, y: 244, hue: "violet", icon: "⌘", floors: 6, width: 42, style: "screen" },
  { id: "apps", name: "Mobile app development", short: "Mobile apps", description: "Purpose-built Android and iOS apps for customers and teams.", x: 1068, y: 388, hue: "blue", icon: "▯", floors: 3, width: 52, style: "podium" },
  { id: "systems", name: "ERP & systems", short: "ERP & systems", description: "Connected management systems for operations, CRM, and automation.", x: 856, y: 407, hue: "gold", icon: "▦", floors: 7, width: 45, style: "grid" },
  { id: "branding", name: "Branding & design", short: "Brand design", description: "Distinctive visual identities and creative that help build trust.", x: 344, y: 407, hue: "coral", icon: "✎", floors: 8, width: 48, style: "studio", glass: "studio" },
  { id: "traditional", name: "Traditional marketing", short: "Traditional", description: "Offline campaigns across outdoor, print, and local advertising.", x: 132, y: 388, hue: "violet", icon: "▤", floors: 2, width: 56, style: "billboard" },
];

const tones = {
  coral: { roof: "#f6eee7", front: "#d8d0c8", side: "#bcb5af", glass: "#e7f1f2", edge: "#9eafb2", accent: "#ef7359", lit: "#fff4d6" },
  blue: { roof: "#edf3f2", front: "#cbd6d8", side: "#aab9bd", glass: "#d9eeee", edge: "#849da4", accent: "#5a9eaf", lit: "#fff4d6" },
  gold: { roof: "#f5f0e6", front: "#d8d0c0", side: "#bcb29f", glass: "#e6ece8", edge: "#9b9f91", accent: "#c99b55", lit: "#fff4d6" },
  violet: { roof: "#f1eef1", front: "#d3cbd4", side: "#b2a9b4", glass: "#e5e8ed", edge: "#9c9fac", accent: "#9079a6", lit: "#fff4d6" },
};

// Widths are measured at each storey, from ground level upwards.
const massing = {
  media: (floor, width) => width - (floor >= 4 ? 10 : 0),
  tower: (floor, width) => width - (floor >= 6 ? 8 : 0),
  terrace: (floor, width) => width - floor * 7,
  screen: (floor, width) => width - (floor === 0 ? 9 : 0),
  podium: (floor, width) => width - (floor > 0 ? 16 : 0),
  grid: (floor, width) => width - (floor >= 4 ? 10 : 0),
  studio: (floor, width) => width - Math.floor(floor / 2) * 6,
  billboard: (floor, width) => width - floor * 9,
};

function EntranceFeature({ kind, color, turn }) {
  const common = { fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  const features = {
    media: <><rect x="-16" y="-19" width="32" height="18" rx="2" fill="#243839" /><path d="M-11-6l7-5 6 2 8-6m-5 0h5v5" {...common} /><path d="M-6 0v6M6 0v6" stroke="#656e69" /></>,
    tower: <g {...common}><path d="M-15-4l15-17L15-4M-15-4h30M0-21V6" />{[[-15,-4],[0,-21],[15,-4],[0,6]].map(([x,y]) => <circle key={y + "," + x} cx={x} cy={y} r="3" fill="#e1f3ee" />)}</g>,
    terrace: <g {...common}><path d="M-15 4h30M-11 1v-5h5v5M-3 1v-10h5V1M5 1v-15h5V1" /><path d="M-11-9l8-6 5 1 9-7m-5 0h5v5" /></g>,
    screen: <><rect x="-17" y="-19" width="34" height="23" rx="2" fill="#283a41" /><path d="M-17-13h34M-10-7l-4 3 4 3M10-7l4 3-4 3M2-9l-4 11" {...common} /><path d="M-7 7H7" stroke="#656e69" strokeWidth="2" /></>,
    podium: <><rect x="-12" y="-25" width="24" height="30" rx="5" fill="#293f44" /><rect x="-8" y="-20" width="16" height="19" rx="2" fill="#c9e4e4" /><path d="M-5-15h3m4 0h3m-10 5h3m4 0h3" {...common} /><circle cy="2" r="1.3" fill="#fff" /></>,
    grid: <g {...common}><path d="M-11-10H1V1h11M1-10v-7" />{[[-11,-10],[1,-17],[1,1],[12,1]].map(([x,y]) => <rect key={y} x={x-4} y={y-4} width="8" height="8" rx="1" fill="#faf2da" />)}</g>,
    studio: <><path d="M0-23 15-10 0 5-15-10Z" fill="#ed8974" /><path d="M0-23v28l15-15Z" fill="#906d9d" /><path d="M0-23 7-6 0 5-8-6Z" fill="#ecd6a3" /></>,
    billboard: <><path d="M-9-3V7M9-3V7" stroke="#656e69" strokeWidth="2" /><rect x="-19" y="-21" width="38" height="18" rx="1" fill="#f7ecdc" stroke={color} strokeWidth="2" /><path d="M-15-7l8-11 7 11Z" fill={color} /><path d="M5-16h9m-9 5h7" {...common} /></>,
  };

  return <g transform={`translate(${40 + turn * 5} ${27 - turn * 15})`} aria-hidden="true">
    <ellipse cy="8" rx="21" ry="5" fill="#564d43" opacity=".17" />
    <path d="M-21 5 1-3 20 5 0 13Z" fill="#e5dfd5" />
    {features[kind]}
  </g>;
}

const FLOOR_DIVISIONS = { media: 4, tower: 4, terrace: 6, screen: 2, podium: 3, grid: 7, studio: 3, billboard: 5 };

function getOfficeFloorHeight(service) {
  return service.style === "billboard" || service.style === "podium" ? 15 : 12;
}

function officeProjection(turn) {
  const yaw = Math.PI / 4 * (1 - turn);
  const pitch = .46 - .35 * turn;
  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);

  return (x, depth, y) => [
    x * cos - depth * sin,
    y + (x * sin + depth * cos) * pitch,
  ];
}

const AnimatedStreets = memo(CampusStreets);

const OfficeBuilding = memo(function OfficeBuilding({ service, active, turn, available, onSelect }) {
  const color = tones[service.hue];
  const floorHeight = getOfficeFloorHeight(service);
  const roofY = 5 - service.floors * floorHeight;
  const divisions = FLOOR_DIVISIONS[service.style];
  const project = officeProjection(turn);
  const podiumWidth = (service.width + 18) / Math.sqrt(2);
  const podium = (y) => [
    project(-podiumWidth, -podiumWidth, y),
    project(-podiumWidth, podiumWidth, y),
    project(podiumWidth, podiumWidth, y),
    project(podiumWidth, -podiumWidth, y),
  ];
  const podiumTop = podium(5);
  const podiumBottom = podium(11);
  const doorWidth = 4.5 + turn;
  const doorCenter = service.width / Math.sqrt(2) * .48 * (1 - turn);
  const doorDepth = massing[service.style](0, service.width) / Math.sqrt(2) + .5;

  return (
    <g
      className={`service-building ${active ? "is-active" : ""}`}
      role="button"
      tabIndex={available ? 0 : -1}
      aria-hidden={available ? undefined : true}
      aria-label={`${service.name}, ${service.floors} floors`}
      aria-pressed={active}
      onClick={available ? onSelect : undefined}
      onKeyDown={available ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(event);
        }
      } : undefined}
      data-office={service.id}
    >
      <title>{service.name}</title>
      <ellipse cy="8" rx={service.width + 22} ry={22 - 11 * turn} fill="#66594b" opacity=".19" filter="url(#ground-shadow)" />
      <polygon points={[podiumTop[1], podiumTop[2], podiumBottom[2], podiumBottom[1]]} fill={color.accent} />
      <polygon points={[podiumTop[2], podiumTop[3], podiumBottom[3], podiumBottom[2]]} fill={color.side} />
      <polygon className="building-plinth" points={podiumTop} fill="#f9f6ed" stroke={color.accent} strokeWidth={active ? 1.6 : 1} />
      {Array.from({ length: service.floors }, (_, floor) => {
        const half = massing[service.style](floor, service.width) / Math.sqrt(2);
        const y = 5 - (floor + 1) * floorHeight;
        const face = (x, row) => project(x, half, y + row);
        const side = (x, row) => project(half, -x, y + row);
        const corners = [project(-half, -half, y), face(-half, 0), face(half, 0), side(half, 0)];

        return (
          <g key={floor}>
            {[face, side].map((point, index) => {
              const inset = half - 1;
              const glassTop = floor === 0 ? 2.5 : 2;
              const glassBottom = floorHeight - 2;
              return (
                <g key={index}>
                  <polygon points={[point(-half, 0), point(half, 0), point(half, floorHeight), point(-half, floorHeight)]} fill={color.side} />
                  <polygon
                    points={[point(-inset, glassTop), point(inset, glassTop), point(inset, glassBottom), point(-inset, glassBottom)]}
                    fill={index === 0 ? `url(#glass-${service.glass ?? "light"})` : "url(#glass-deep)"}
                  />
                  {Array.from({ length: divisions - 1 }, (_, pane) => {
                    const x = -half + 2 * half * (pane + 1) / divisions;
                    return <polyline key={pane} points={[point(x, glassTop), point(x, glassBottom)]} stroke={color.front} strokeWidth={service.style === "grid" ? 1.6 : .8} />;
                  })}
                  {index === 0 && floor === 0 && (
                    <polygon points={[point(-inset, 4), point(-half * .47, 4), point(-half * .47, glassBottom), point(-inset, glassBottom)]} fill="#ead6a6" opacity=".62" />
                  )}
                </g>
              );
            })}
            <polygon points={corners} fill={color.roof} stroke="#f9faf3" strokeWidth=".85" />
            {service.style === "terrace" && <polyline points={[face(-half + 2, -.2), face(half - 2, -.2), side(half - 2, -.2)]} fill="none" stroke="#778f61" strokeWidth="1.7" />}
          </g>
        );
      })}
      <g transform={`translate(0 ${roofY * turn * .17}) scale(1 ${1 - turn * .17})`}>
        <RoofFeature style={service.style} y={roofY} color={color.accent} />
      </g>
      <polygon
        points={[
          project(doorCenter - doorWidth, doorDepth, -5), project(doorCenter + doorWidth, doorDepth, -5),
          project(doorCenter + doorWidth, doorDepth, 5), project(doorCenter - doorWidth, doorDepth, 5),
        ]}
        fill="#cce4de" stroke="#526e6d" strokeWidth="1"
      />
      <polyline points={[project(doorCenter, doorDepth, -5), project(doorCenter, doorDepth, 5)]} stroke="#526e6d" strokeWidth=".65" />
      <EntranceFeature kind={service.style} color={color.accent} turn={turn} />
      <text className="building-label" x="0" y={57 - turn * 24} textAnchor="middle">{service.short}</text>
    </g>
  );
});

function RoofFeature({ style, y, color }) {
  return (
    <g transform={`translate(0 ${y})`} aria-hidden="true">
      {style === "media" && <path d="M-19 3V-7L16-23v10Z" fill="#344a4a" stroke={color} strokeWidth="2" />}
      {style === "tower" && <path d="M0-7v-22m-8 9 8-4 8 4m-11 6 3-2 3 2" fill="none" stroke="#416d76" strokeWidth="1.5" />}
      {style === "terrace" && <path d="M-17-1 0-8 17-1 0 7Z" fill="#99b284" stroke="#d6e0be" strokeWidth="1.5" />}
      {style === "screen" && <path d="M-22 2 2-9 22-1 0 9Z" fill="#6c8292" stroke="#a3b8be" strokeWidth="1.3" />}
      {style === "podium" && <path d="M-19 1 0-8 19 1 0 10Z" fill="#b7d4c8" stroke="#f0f6ec" strokeWidth="1.3" />}
      {style === "grid" && <path d="M-14 1v-7L0-12l14 6v7L0 8Z M-14-6 0 1 14-6M0 1v7" fill="#9eaba5" stroke="#d9e5da" strokeWidth="1.3" />}
      {style === "studio" && <path d="M-14-2 0-8 14-2 0 5Z M-4-6 7-1" fill="#ebd0c3" stroke={color} strokeWidth="1.5" />}
      {style === "billboard" && <path d="M-30 3 0-11 32 3 0 17Z M-14 3 0-3 14 3" fill="#c5b9b2" stroke="#e7e1d6" strokeWidth="1.3" />}
    </g>
  );
}

const headquarters = {
  id: "headquarters",
  name: "ASKreativ headquarters",
  description: "The central office connects ASKreativ’s strategy, design, marketing, and technology teams.",
  icon: "◆",
  hue: "blue",
};

const Headquarters = memo(function Headquarters({ active, available, onSelect }) {
  const floorCount = 16;
  const base = -15;
  const top = base - floorCount * 13;
  return (
    <g transform="translate(600 355)">
      <g
        className={`headquarters service-building ${active ? "is-active" : ""}`}
        role="button"
        tabIndex={available ? 0 : -1}
        aria-hidden={available ? undefined : true}
        aria-label="ASKreativ headquarters, 16 floors"
        aria-pressed={active}
        onClick={available ? onSelect : undefined}
        onKeyDown={available ? (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect();
          }
        } : undefined}
      >
        <title>ASKreativ headquarters</title>
        <ellipse cx="8" cy="14" rx="115" ry="44" fill="#515b52" opacity=".23" filter="url(#ground-shadow)" />
        <path d="M-109 4 0-51 109 4 0 59Z" fill="#f7f5e9" stroke="#abb6a4" strokeWidth="1.4" />
        <path d="M-109 4v7L0 67l109-56V4L0 59Z" fill="#bcc3b3" />
        <path d="M-83 12 0-31 83 12 0 54Z" fill="#dfded0" />
        <path d="M-83 12 0-31 83 12 0 54Z" fill="url(#paver-grid)" />
        <path d={`M-61 ${top} 0 ${top + 29} 61 ${top}V${base}L0 ${base + 29} -61 ${base}Z`} fill="#657e80" />
        {Array.from({ length: floorCount }, (_, floor) => {
          const y = top + floor * 13;
          return (
            <g key={floor} transform={`translate(0 ${y})`}>
              <path d="M-60 1 0 29v10l-60-29Z" fill="url(#glass-light)" />
              <path d="M0 29 60 1v9L0 39Z" fill="url(#glass-deep)" />
              <path d="M-60 12 0 41 60 12" fill="none" stroke="#b4c6c0" strokeWidth="1.1" />
              {floor % 4 === 2 && <path d="M-45 9l9 4v8l-9-4ZM12 24l10-5v8l-10 5Z" fill="#e6d8a9" opacity=".82" />}
            </g>
          );
        })}
        <path d={`M-43 ${top + 8}v207m15-200v207m15-200v207m13-201v207m14-213v207m14-214v207m14-213v207`} fill="none" stroke="#dfebe4" strokeWidth="1.5" opacity=".65" />
        <path d={`M-67 ${top} 0 ${top - 32} 67 ${top} 0 ${top + 31}Z`} fill="#e8eee6" stroke="#f8faf4" strokeWidth="2.2" />
        <path d={`M-67 ${top}v6L0 ${top + 37}l67-31v-6L0 ${top + 31}Z`} fill="#aabdb8" />
        <path d={`M-29 ${top - 10} 0 ${top - 25} 29 ${top - 10} 0 ${top + 5}Z`} fill="#6b898b" stroke="#d4e4dc" strokeWidth="2" />
        <path d={`M0 ${top - 10}v-24`} stroke="#3e6265" strokeWidth="1.8" />
        <circle cy={top - 34} r="2.3" fill="#ed9272" />
        <text className="hq-sign" x="-56" y="-33" transform="matrix(1 .47 0 1 0 0)">ASKREATIV</text>
        <path d="M-61-13 0 17l61-30v17L0 34-61 4Z" fill="#638184" />
        <path d="M-14 13 0 20l14-7v15L0 35-14 28Z" fill="#c9dcd5" stroke="#e5ede4" />
        <path d="M-39 9 0 28 39 9 0 5Z" fill="#fdf6e5" stroke="#c9c4ad" />
        <path d="M-28 15 0 28l28-13" fill="none" stroke="#bc765c" strokeWidth="1.8" />
        <path d="M-22 34 0 45l22-11M-22 37 0 48l22-11" fill="none" stroke="#899993" strokeWidth="1.4" />
        <text y="78" textAnchor="middle" className="hq-caption">ASKREATIV HEADQUARTERS</text>
      </g>
    </g>
  );
});

const OVERVIEW = [0, 42, 1200, 553];
const NO_TURN = { id: null, amount: 0 };

function getCloseup(service, aspect) {
  const roof = 5 - getOfficeFloorHeight(service) * service.floors;
  const entrance = 40;
  const height = Math.max(entrance - roof + 48, (service.width * 2 + 40) / aspect);
  const width = height * aspect;
  return [service.x - width / 2 + 6, service.y + (roof + entrance - height) / 2, width, height];
}

function useOfficeCamera(map, focused) {
  const currentView = useRef(OVERVIEW);
  const currentTurn = useRef(NO_TURN);
  const [turn, setTurn] = useState(NO_TURN);

  useLayoutEffect(() => {
    const svg = map.current;
    if (!focused && currentTurn.current.id === null) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startView = currentView.current;
    const startTurn = currentTurn.current;
    const id = focused?.id ?? startTurn.id;
    const initialAngle = startTurn.id === id ? startTurn.amount : 0;
    const targetAngle = focused ? 1 : 0;
    let aspect = svg.clientWidth / svg.clientHeight || OVERVIEW[2] / OVERVIEW[3];
    let frame;
    let started;
    let finished = false;

    function paint(progress) {
      const destination = focused ? getCloseup(focused, aspect) : OVERVIEW;
      const travel = 1 - (1 - progress) ** 3;
      const turnProgress = focused ? Math.max(0, (progress - .14) / .86) : progress;
      const rotation = turnProgress * turnProgress * (3 - 2 * turnProgress);
      currentView.current = destination.map((value, index) => startView[index] + (value - startView[index]) * travel);
      svg.setAttribute("viewBox", currentView.current.join(" "));
      const amount = initialAngle + (targetAngle - initialAngle) * rotation;
      currentTurn.current = progress === 1 && !focused ? NO_TURN : { id, amount };
      setTurn(currentTurn.current);
    }

    function tick(time) {
      started ??= time;
      const progress = Math.min((time - started) / 850, 1);
      paint(progress);
      finished = progress === 1;
      if (!finished) frame = requestAnimationFrame(tick);
    }

    function complete() {
      cancelAnimationFrame(frame);
      finished = true;
      paint(1);
    }

    function onMotionChange() {
      if (reducedMotion.matches) complete();
    }

    const resize = new ResizeObserver(() => {
      aspect = svg.clientWidth / svg.clientHeight || OVERVIEW[2] / OVERVIEW[3];
      if (finished && focused) {
        currentView.current = getCloseup(focused, aspect);
        svg.setAttribute("viewBox", currentView.current.join(" "));
      }
    });
    resize.observe(svg);
    reducedMotion.addEventListener("change", onMotionChange);
    if (reducedMotion.matches) complete();
    else frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener("change", onMotionChange);
      resize.disconnect();
    };
  }, [focused, map]);

  return turn;
}

export default function ServiceSkyline() {
  const [selected, setSelected] = useState(services[0]);
  const [trafficPaused, setTrafficPaused] = useState(false);
  const [focused, setFocused] = useState(null);
  const map = useRef(null);
  const back = useRef(null);
  const opener = useRef(null);
  const turn = useOfficeCamera(map, focused);

  const selectOffice = useCallback((event) => {
    const service = services.find((office) => office.id === event.currentTarget.dataset.office);
    opener.current = event.currentTarget;
    setSelected(service);
    setFocused(service);
  }, []);

  const selectHeadquarters = useCallback(() => setSelected(headquarters), []);

  useLayoutEffect(() => {
    if (focused) {
      back.current.focus({ preventScroll: true });
    } else if (opener.current) {
      opener.current.focus({ preventScroll: true });
      opener.current = null;
    }
  }, [focused]);

  return (
    <section
      className="skyline-section"
      id="services"
      aria-label="Interactive ASKreativ services"
      onKeyDown={(event) => {
        if (event.key === "Escape" && focused) {
          event.preventDefault();
          setFocused(null);
        }
      }}
    >
      <div className="skyline-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Hyderabad · Digital growth studio</p>
        <h1>Good ideas need<br /><span>great foundations.</span></h1>
        <p className="skyline-intro">A connected team for the work that moves your business forward.</p>
      </div>

      <div className="skyline-stage">
        <div className="stage-halo" />
        <div className="map-viewport" data-closeup={Boolean(focused)}>
          <button className="campus-return" ref={back} type="button" hidden={!focused} onClick={() => setFocused(null)}>
            <span aria-hidden="true">←</span> Back to campus
          </button>
          <svg ref={map} className="service-map" viewBox={OVERVIEW.join(" ")} role="group" aria-label="Choose a service building">
            <defs>
              <linearGradient id="glass-light" x2="75%" y2="100%">
                <stop stopColor="#c0e2e0" /><stop offset=".48" stopColor="#779fa4" /><stop offset=".52" stopColor="#adc9c6" /><stop offset="1" stopColor="#53777e" />
              </linearGradient>
              <linearGradient id="glass-deep" x2="80%" y2="100%">
                <stop stopColor="#84aeb0" /><stop offset=".54" stopColor="#557a81" /><stop offset=".57" stopColor="#729697" /><stop offset="1" stopColor="#38595f" />
              </linearGradient>
              <linearGradient id="glass-ai" x2="80%" y2="100%">
                <stop stopColor="#b0e3e2" /><stop offset=".45" stopColor="#508791" /><stop offset="1" stopColor="#2f5560" />
              </linearGradient>
              <linearGradient id="glass-studio" x2="80%" y2="100%">
                <stop stopColor="#f1dfd7" /><stop offset=".5" stopColor="#b38588" /><stop offset="1" stopColor="#6c647a" />
              </linearGradient>
              <linearGradient id="glass-seo" x2="80%" y2="100%">
                <stop stopColor="#e2ebc7" /><stop offset=".54" stopColor="#a1b4a1" /><stop offset="1" stopColor="#617e73" />
              </linearGradient>
              <filter id="ground-shadow" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="5" /></filter>
            </defs>
            <StreetLayer />
            {/* Fine routes tie every service office to the central ASKreativ tower. */}
            <g className="service-routes" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M160 244 300 260 440 328 535 352" /><path d="M370 188 430 205 535 325" />
              <path d="M830 151 770 205 665 325" /><path d="M1040 244 900 260 760 328 665 352" />
              <path d="M1040 388 900 376 760 365 665 365" /><path d="M830 407 770 390 665 380" />
              <path d="M370 407 430 390 535 380" /><path d="M160 388 300 376 440 365 535 365" />
            </g>
            <g className="route-nodes" fill="#fff"><circle cx="300" cy="260" r="4"/><circle cx="430" cy="205" r="4"/><circle cx="770" cy="205" r="4"/><circle cx="900" cy="260" r="4"/><circle cx="900" cy="376" r="4"/><circle cx="770" cy="390" r="4"/><circle cx="430" cy="390" r="4"/><circle cx="300" cy="376" r="4"/></g>
            <Headquarters active={selected.id === headquarters.id} available={!focused} onSelect={selectHeadquarters} />
            {services.map((service) => (
              <g key={service.id} transform={`translate(${service.x} ${service.y})`}>
                <OfficeBuilding
                  service={service}
                  active={selected.id === service.id}
                  turn={turn.id === service.id ? turn.amount : 0}
                  available={!focused || focused.id === service.id}
                  onSelect={selectOffice}
                />
              </g>
            ))}
            <AnimatedStreets paused={trafficPaused} />
          </svg>
        </div>
        <div className="mobile-services" aria-label="Explore services">
          {[headquarters, ...services].map((service) => (
            <button
              key={service.id}
              type="button"
              data-office={service.id}
              aria-pressed={selected.id === service.id}
              onClick={service.id === headquarters.id ? () => {
                selectHeadquarters();
                setFocused(null);
                opener.current = null;
              } : selectOffice}
            >
              {service.short ?? "Headquarters"}
            </button>
          ))}
        </div>
        <div className="service-detail" aria-live="polite">
          <span className={`detail-icon tone-${selected.hue}`}>{selected.icon}</span>
          <div><strong>{selected.name}</strong><p>{selected.description}</p></div>
          <a href="https://www.askreativ.in/contact" target="_blank" rel="noreferrer" aria-label={`Enquire about ${selected.name}`}>↗</a>
        </div>
        <div className="map-controls">
          <p className="map-hint">{focused ? "Front entrance" : "Select a building to explore a service"}</p>
          <button type="button" className="traffic-toggle" onClick={() => setTrafficPaused(!trafficPaused)}>
            {trafficPaused ? "Resume traffic" : "Pause traffic"}
          </button>
        </div>
      </div>
      <a className="contact-link" href="https://www.askreativ.in/contact" target="_blank" rel="noreferrer">Talk to our team <span>↗</span></a>
    </section>
  );
}
