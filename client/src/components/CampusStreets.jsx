import { useEffect, useRef } from "react";

const boulevard = "M-80 479 600 549 1280 479";
const accessRoad = "M780 403 610 548";
const routes = [
  { points: [[-80, 491], [541, 553], [600, 559], [1280, 489]], stopIndex: 1, signal: "main" },
  { points: [[1280, 468], [669, 531], [600, 539], [-80, 468]], stopIndex: 1, signal: "main" },
  { points: [[775, 408], [666, 501], [625, 539], [634, 553], [1280, 489]], stopIndex: 1, signal: "side" },
].map(({ points, stopIndex, signal }) => {
  const lengths = points.map(([x, y], index) => {
    if (!index) return 0;
    const [previousX, previousY] = points[index - 1];
    return Math.hypot(x - previousX, y - previousY);
  });
  const distances = lengths.map((_, index) => lengths.slice(0, index + 1).reduce((sum, length) => sum + length, 0));
  return { points, lengths, distances, stop: distances[stopIndex], length: distances.at(-1), signal };
});

const vehicles = [
  { route: 0, offset: 215, paint: "#b86148", type: "car" },
  { route: 0, offset: 522, paint: "#d5a86e", type: "car" },
  { route: 0, offset: 945, paint: "#dce5df", type: "car" },
  { route: 1, offset: 388, paint: "#426375", type: "van" },
  { route: 1, offset: 694, paint: "#879d82", type: "car" },
  { route: 2, offset: 55, paint: "#b5cbd0", type: "van" },
];

function Crosswalk({ x, y, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} fill="#e5e5d9">
      {[-18, -12, -6, 0, 6, 12, 18].map((line) => (
        <rect key={line} x="-5" y={line} width="10" height="2.7" rx=".4" />
      ))}
    </g>
  );
}

export function StreetLayer() {
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="campus-ground" x2="0%" y2="100%">
          <stop stopColor="#ebece1" /><stop offset="1" stopColor="#d4ddca" />
        </linearGradient>
        <linearGradient id="campus-asphalt" x2="0%" y2="100%">
          <stop stopColor="#646d6d" /><stop offset="1" stopColor="#455050" />
        </linearGradient>
        <pattern id="paver-grid" width="12" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 0h12M6 0v4M0 4h12M0 4v4" fill="none" stroke="#b5b8a9" opacity=".42" strokeWidth=".55" />
        </pattern>
      </defs>
      <path d="M20 245 324 155 867 155 1180 245 1180 470 600 539 20 470Z" fill="url(#campus-ground)" stroke="#c4cbbd" strokeWidth="2" />
      <path d="M65 295 340 218 861 218 1132 295 1132 447 600 510 65 447Z" fill="#e9e9de" />
      <path d="M65 295 340 218 861 218 1132 295 1132 447 600 510 65 447Z" fill="url(#paver-grid)" />
      <path d="M100 313 470 263 536 299 412 340 110 348ZM746 300 850 267 1090 314 1090 352 853 344Z" fill="#b7c5a6" stroke="#d0d9c2" strokeWidth="3" />
      <path d="M94 443 274 433 268 476 99 459ZM335 463 500 440 533 489 383 499ZM826 455 1012 444 1083 461 862 490Z" fill="#b1c39f" stroke="#ececdf" strokeWidth="3" />
      <g fill="none" strokeLinejoin="round">
        <path d={accessRoad} stroke="#a7aea3" strokeWidth="50" />
        <path d={accessRoad} stroke="#e1dfd2" strokeWidth="46" />
        <path d={boulevard} stroke="#929a93" strokeWidth="74" />
        <path d={boulevard} stroke="#dfddd0" strokeWidth="70" />
        <path d={accessRoad} stroke="url(#campus-asphalt)" strokeWidth="31" />
        <path d={boulevard} stroke="url(#campus-asphalt)" strokeWidth="49" />
        <path d="M-60 457 575 523M677 518 1260 458M-60 501 600 572 1260 501" stroke="#d4dbd3" strokeWidth="1.1" opacity=".8" />
        <path d="M-60 481 576 547M672 542 1260 481M775 409 661 505" stroke="#e2c687" strokeWidth="1.2" strokeDasharray="10 9" />
        <path d="M553 551l-1 18M660 519l2 18M655 499l13 13" stroke="#edeadc" strokeWidth="1.6" />
      </g>
      <Crosswalk x={571} y={548} angle={6} />
      <Crosswalk x={642} y={544} angle={-6} />
      <Crosswalk x={670} y={496} angle={-42} />
      <g fill="#e2e6da" opacity=".8">
        <path d="M366 535l12-4-1 3 12 1v2l-12-1v3Z" transform="rotate(180 377 535)" />
        <path d="M810 517l12-4-1 3 12-1v2l-12 1v3Z" />
      </g>
    </g>
  );
}

function Tree({ x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="5" cy="4" rx="18" ry="5" fill="#43554a" opacity=".22" />
      <ellipse rx="9" ry="4" fill="#8b8a68" stroke="#dcdac9" strokeWidth="1.6" />
      <path d="M-1 0v-28m0 11-7-11m7 8 9-11" fill="none" stroke="#716348" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M-13-24Q-22-29-15-38-13-47-4-45 4-52 10-45 21-42 17-34 21-26 11-23 3-18-4-22-11-20-13-24Z" fill="url(#tree-canopy)" />
      <path d="M-11-36q3-6 8-5m3-4q7-2 12 4" stroke="#b5c897" strokeWidth="1.2" fill="none" opacity=".85" />
    </g>
  );
}

function Lamp({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="5" ry="2" fill="#9a9e89" />
      <path d="M0 0v-36q0-5 5-5h10" fill="none" stroke="#465957" strokeWidth="2.2" />
      <path d="M10-43h12v4H10Z" fill="#435451" />
      <path d="M12-39h8" stroke="#fff2b8" strokeWidth="1.6" />
    </g>
  );
}

function Bench({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-12 0v4m24-2v4M-14-11V0m26-8V2" stroke="#4b5850" strokeWidth="1.5" />
      <path d="M-14-12 12-9v4l-26-3Z" fill="#a17250" />
      <path d="M-15-3 11 0 16-3-10-6Z" fill="#ba9168" />
      <path d="M-13-2 11 1M-12-10l22 2" stroke="#865838" strokeWidth=".7" />
    </g>
  );
}

function Signal({ x, y, signal }) {
  return (
    <g className="traffic-signal" data-signal={signal} transform={`translate(${x} ${y})`}>
      <ellipse rx="5" ry="2.5" fill="#868b7e" />
      <path d="M0 0v-31" stroke="#414b49" strokeWidth="2.3" />
      <rect x="-5" y="-42" width="10" height="22" rx="2.3" fill="#303c3b" />
      <circle className="signal-red" data-light="red" cy="-37" r="2.35" fill="#ff695b" />
      <circle className="signal-amber" data-light="amber" cy="-31" r="2.35" fill="#ffbd48" />
      <circle className="signal-green" data-light="green" cy="-25" r="2.35" fill="#91f495" />
    </g>
  );
}

function Vehicle({ paint, type, index }) {
  const isVan = type === "van";
  return (
    <g className="campus-vehicle" data-vehicle={index}>
      <ellipse cx="1" cy="2" rx="13" ry="5.5" fill="#262f30" opacity=".35" />
      <path d="M-8-4h4m8 0h4m-16 8h4m8 0h4" stroke="#263032" strokeWidth="2.7" strokeLinecap="round" />
      <rect x="-11" y="-4" width="22" height="8" rx={isVan ? 2 : 3.5} fill={paint} stroke="#374345" strokeWidth=".6" />
      <path d={isVan ? "M-9-2.8H2v5.6H-9Z" : "M-5-3 4-2.8 6 0 4 2.8-5 3-7 0Z"} fill={isVan ? "#ebe9df" : "#acbdba"} />
      <path d={isVan ? "M5-2.7h2.3v5.4H5Z" : "M3-2.5 5 0 3 2.5M-5-2.5-6.5 0-5 2.5"} fill="#40585c" />
      <path d="M9-2v1m0 2v1" stroke="#fff4ce" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M-10-2.3v1m0 2.6v1" stroke="#f78572" strokeWidth="1.2" />
    </g>
  );
}

function placeVehicle(element, route, distance) {
  const nextIndex = route.distances.findIndex((point, index) => index > 0 && point >= distance);
  const [x1, y1] = route.points[nextIndex - 1];
  const [x2, y2] = route.points[nextIndex];
  const progress = (distance - route.distances[nextIndex - 1]) / route.lengths[nextIndex];
  const x = x1 + (x2 - x1) * progress;
  const y = y1 + (y2 - y1) * progress;
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  element.setAttribute("transform", `translate(${x} ${y}) rotate(${angle})`);
}

function getLights(elapsed) {
  const cycle = elapsed % 23;
  if (cycle < 9) return { main: "green", side: "red" };
  if (cycle < 11) return { main: "amber", side: "red" };
  if (cycle < 13) return { main: "red", side: "red" };
  if (cycle < 19) return { main: "red", side: "green" };
  if (cycle < 21) return { main: "red", side: "amber" };
  return { main: "red", side: "red" };
}

const trees = [
  [183, 304, .82], [263, 281, .76], [455, 314, .86], [753, 311, .84], [1003, 307, .88],
  [82, 442, .96], [181, 455, .91], [224, 472, 1.06], [385, 481, .92], [492, 478, .8],
  [733, 471, .77], [903, 471, .86], [971, 471, 1], [1123, 443, .94],
];

export default function CampusStreets({ paused }) {
  const root = useRef(null);
  const elapsed = useRef(0);
  const positions = useRef(vehicles.map((vehicle) => vehicle.offset));

  useEffect(() => {
    const street = root.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const carElements = [...street.querySelectorAll("[data-vehicle]")];
    const signalElements = [...street.querySelectorAll("[data-signal]")];
    let frame = 0;
    let previousTime;
    let previousLights;

    function draw() {
      const lights = getLights(elapsed.current);
      if (lights.main !== previousLights?.main || lights.side !== previousLights?.side) {
        for (const signal of signalElements) signal.dataset.active = lights[signal.dataset.signal];
        previousLights = lights;
      }
      vehicles.forEach(({ route }, index) => placeVehicle(carElements[index], routes[route], positions.current[index]));
    }

    function advance(time) {
      const delta = Math.min((time - (previousTime ?? time)) / 1000, .06);
      previousTime = time;
      elapsed.current += delta;
      const lights = getLights(elapsed.current);
      const currentPositions = positions.current;
      positions.current = currentPositions.map((position, index) => {
        const { route: routeIndex, type } = vehicles[index];
        const route = routes[routeIndex];
        const speed = type === "van" ? 40 : 48;
        let maximum = route.length;
        if (position <= route.stop && lights[route.signal] !== "green") maximum = route.stop;
        vehicles.forEach((other, otherIndex) => {
          const leading = currentPositions[otherIndex];
          if (other.route === routeIndex && leading > position) maximum = Math.min(maximum, leading - 28);
        });
        const clearance = Math.max(0, maximum - position);
        const approachSpeed = maximum === route.length ? speed : Math.min(speed, Math.sqrt(165 * clearance));
        const next = position + Math.min(clearance, approachSpeed * delta);
        if (next < route.length) return next;
        const entranceOccupied = vehicles.some((other, otherIndex) =>
          other.route === routeIndex && otherIndex !== index && currentPositions[otherIndex] < 30
        );
        return entranceOccupied ? route.length - .01 : 0;
      });
      draw();
      frame = requestAnimationFrame(advance);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      previousTime = undefined;
      draw();
      if (!paused && !reducedMotion.matches) frame = requestAnimationFrame(advance);
    }

    updateMotion();
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, [paused]);

  return (
    <g ref={root} aria-hidden="true" pointerEvents="none">
      <defs>
        <radialGradient id="tree-canopy" cx="35%" cy="27%" r="75%">
          <stop stopColor="#a5ba83" /><stop offset=".5" stopColor="#789862" /><stop offset="1" stopColor="#4f724e" />
        </radialGradient>
      </defs>
      {trees.map(([x, y, scale]) => <Tree key={x} x={x} y={y} scale={scale} />)}
      {[[132, 465], [313, 487], [480, 503], [725, 504], [875, 490], [1057, 471]].map(([x, y]) => <Lamp key={x} x={x} y={y} />)}
      {[[260, 469], [443, 476], [766, 473], [942, 453]].map(([x, y]) => <Bench key={x} x={x} y={y} />)}
      {vehicles.map((vehicle, index) => <Vehicle key={index} {...vehicle} index={index} />)}
      <Signal x={544} y={522} signal="main" />
      <Signal x={677} y={567} signal="main" />
      <Signal x={660} y={485} signal="side" />
    </g>
  );
}
