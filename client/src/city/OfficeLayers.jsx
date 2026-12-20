import { leafWidth } from "./entranceDimensions";
import { useEffect, useMemo } from "react";
import { CanvasTexture } from "three";
import { BoxBatch, seedGenerator } from "./Geometry";

// Recessed room walls get a pool of ceiling light and darker corners.
function wallLighting() {
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(96, 10, 3, 96, 12, 116);
  gradient.addColorStop(0, "#fff");
  gradient.addColorStop(.36, "#c7c7c7");
  gradient.addColorStop(.8, "#464646");
  gradient.addColorStop(1, "#181818");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 192, 96);
  ctx.fillStyle = "#0003";
  for (let x = 0; x < 192; x += 32) ctx.fillRect(x, 0, 1, 96);
  return new CanvasTexture(canvas);
}

const finishes = {
  accent: [],
  limestone: ["#e4cdb2", { roughness: .78, emissive: "#513529", emissiveIntensity: .32 }],
  silver: ["#9faec0", { metalness: .76, roughness: .28 }],
  bronze: ["#b78f5d", { metalness: .65, roughness: .29 }],
  dark: ["#172336", { metalness: .38, roughness: .35 }],
  glass: ["#659dc5", { transparent: true, depthWrite: false, opacity: .42, metalness: .55, roughness: .15, envMapIntensity: 1.9 }],
  carpet: ["#5f534a", { roughness: .85 }],
  partitions: ["#bab5a6", { emissive: "#766657", emissiveIntensity: .13 }],
  amber: ["#ffd8a3", { emissive: "#ffbd74", emissiveIntensity: .74 }],
  warm: ["#d5b893", { emissive: "#f7c593", emissiveIntensity: .34 }],
  cool: ["#819baa", { emissive: "#7398c9", emissiveIntensity: .31 }],
  unlit: ["#24354e", { emissive: "#283b5c", emissiveIntensity: .34 }],
  light: ["#fff2cf", { emissive: "#ffcf88", emissiveIntensity: 3.3 }],
  screens: ["#bad6e8", { emissive: "#8ccfff", emissiveIntensity: .68 }],
  greenery: ["#63924c", { emissive: "#37542d", emissiveIntensity: .3 }],
};

export function towerParts(building) {
  const parts = Object.fromEntries(Object.keys(finishes).map(key => [key, []]));
  const random = seedGenerator(9427);
  const { width, depth, height, floors, groundHeight, floorHeight } = building;
  for (let floor = 0; floor < floors; floor++) {
    const bottom = floor ? groundHeight + (floor - 1) * floorHeight : 0;
    const top = floor ? bottom + floorHeight : groundHeight;
    const hq = building.id === "hq";
    const terrace = hq && floor === floors - 1;
    const setback = building.id === "seo" ? floor * 2.5 : 0;
    const stagger = building.id === "erp" ? [0, 1.5, -1.5, 0][Math.floor(floor / 2)] : 0;
    const offset = building.id === "branding" ? Math.sin(floor * .92) * 1.6 : stagger;
    const inset = building.id === "apps" && floor ? 2 : 0;
    const first = Object.fromEntries(Object.entries(parts).map(([key, rows]) => [key, rows.length]));
    const w = terrace ? width - 6 : width - inset * 2 - setback * 2;
    const d = terrace ? depth - 6 : depth - inset - setback * 2;
    parts.carpet.push([0, bottom + .12, 0, w, .24, d]);
    parts.dark.push([0, top - .23, 0, w + .14, .46, d + .14]);
    parts.silver.push([0, top - .48, 0, w + .24, .08, d + .24]);
    const base = floor < (hq ? 2 : 1);
    for (let side = 0; side < 4; side++) {
      const horizontal = side % 2 === 0;
      const sign = side < 2 ? 1 : -1;
      const span = horizontal ? w : d;
      const edge = (horizontal ? d : w) / 2;
      const place = (kind, x, y, z, sx, sy, sz) => {
        const outward = (edge + z) * sign;
        // Leave the central office and entrance free of exterior display bays.
        if (!floor && z < -.3 &&
            (horizontal ? Math.abs(x)-sx/2 < 6 : Math.abs(outward)-sz/2 < 6 && x+sx/2 > d/2-17.6)) return;
        parts[kind].push(horizontal ? [x, y, outward, sx, sy, sz] : [outward, y, x, sz, sy, sx]);
      };
      const roomHeight = top - bottom - .74;
      const center = bottom + .24 + roomHeight / 2;
      const count = Math.round(span / 1.5);
      const pitch = span / count;
      const roomCount = Math.ceil(span / 6);
      for (let room = 0; room < roomCount; room++) {
        const left = -span / 2 + room * 6;
        const length = Math.min(6, span / 2 - left);
        const x = left + length / 2;
        const lobby = !floor && side === 0 && Math.abs(x) < 8;
        const tone = random();
        const finish = lobby ? "amber" : tone < .29 ? "unlit" : tone < .44 ? "cool" : tone < .73 ? "warm" : "amber";
        const lit = finish !== "unlit";
        const meeting = random() < .28;
        const rear = lobby ? -7 : -3.8;
        place(finish, x, center, rear, length, roomHeight, .14);
        if (!lobby) place("partitions", left + .08, center, -2.16, .13, roomHeight, 3.32);
        if (lit) {
          place("light", x, top - .58, -1.6, length * .74, .06, .24);
          place("warm", x, top - .55, -2, length - .14, .045, 3.35);
        }
        if (lobby || length < 4 || span < 10) continue;
        for (const offset of meeting ? [0] : [-1.34, 1.34]) {
          const deskX = x + offset;
          place("carpet", deskX, bottom + 1, -1.85, meeting ? 3.8 : 2.2, .11, .84);
          place("dark", deskX, bottom + .62, -1.85, .56, .72, .51);
          if (meeting) {
            place("dark", x, bottom + 1.9, -3.65, 2.58, 1.45, .09);
            for (const chair of [-1.4, -.47, .47, 1.4]) {
              place("dark", deskX + chair, bottom + 1, -1.18, .51, .74, .13);
            }
            continue;
          }
          place("dark", deskX, bottom + 1.3, -1.76, .1, .5, .1);
          place(lit && random() > .42 ? "screens" : "dark", deskX, bottom + 1.51, -1.78, .93, .54, .075);
          place("dark", deskX + .29, bottom + 1, -2.66, .56, .85, .15);
        }
        if (random() < .45) {
          place("bronze", left + .51, bottom + .53, -.89, .46, .58, .46);
          place("greenery", left + .51, bottom + 1.29, -.89, .57, 1.02, .54);
        }
        if (random() < .34) {
          const drop = .46 + random() * 1.24;
          place("partitions", x, top - .6 - drop / 2, -.52, length - .12, drop, .05);
        }
      }
      const entrance = floor === 0 && side === 0;
      const leaf = leafWidth(building);
      const opening = hq ? 4.5 : leaf;
      for (let pane = 0; pane < count; pane++) {
        const x = -span / 2 + pane * pitch;
        // Clip the actual pane edges, even when a centre pane straddles the door.
        const left = entrance && x + pitch > 0 ? Math.max(x, opening) : x;
        const right = entrance && x < 0 ? Math.min(x + pitch, -opening) : x + pitch;
        if (right - left <= .01) continue;
        place("glass", (left + right)/2, center, -.13, right - left - .01, roomHeight, .035);
        // Keep both pockets clear of projecting columns and window frames.
        if (entrance && Math.abs(x + .25) < 2 * leaf + .36) continue;
        place("silver", x + .045, center, -.02, .092, roomHeight, .28);
        if (base && pane % 3 === 0) place("limestone", x + .25, center, .09, .51, roomHeight, .51);
      }
      if (entrance) {
        const gap = opening * 2;
        if (!hq) {
          for (const sign of [-1,1]) {
            place("silver", sign*(leaf+.045), center, -.02, .09, roomHeight, .28);
            place("silver", sign*(2*leaf+.055), center, -.02, .09, roomHeight, .28);
          }
          place("glass", 0, (top-.5+3.38)/2, -.13, gap, top-.5-3.38, .035);
        }
        for (const sign of [-1,1]) place("silver", sign*(span+gap)/4, .96, -.02, (span-gap)/2, .056, .16);
      } else place("silver", 0, bottom + .96, -.02, span, .056, .16);
      if (base) place("limestone", 0, top - .27, .14, span, .54, .44);
      if (terrace || (setback && horizontal)) {
        place("glass", 0, bottom + .81, 2.88, span + 5.8, 1.1, .08);
        place("silver", 0, bottom + 1.4, 2.88, span + 5.8, .08, .11);
        for (let x = -span / 2 + 2; x < span / 2; x += 5) {
          place("limestone", x, bottom + .52, 1.94, 3.7, .65, 1.08);
          place("greenery", x, bottom + 1.17, 1.94, 3.58, .72, .93);
        }
      }
    }
  
    if (!hq) {
      const heightOfFloor = top - bottom;
      const trim = building.id === "marketing" ? .36 : .11;
      parts.accent.push([0,top-.32,0,w+.32,trim,d+.32]);
      if (building.id === "web" || building.id === "erp") {
        for (const sign of [-1,1]) parts.limestone.push([sign*(w/2-.22),bottom+heightOfFloor/2,d/2,.54,heightOfFloor,.8]);
      }
      for (const [key, rows] of Object.entries(parts)) {
        for (let i = first[key]; i < rows.length; i++) rows[i][0] += offset;
      }
    }
  }
  return parts;
}

export function OfficeLayers({ tower, accent }) {
  const wallMap = useMemo(wallLighting, []);
  useEffect(() => () => wallMap.dispose(), [wallMap]);
  return Object.entries(tower).map(([name, boxes]) => {
    const [color, material] = name === "accent"
      ? [accent, { emissive: accent, emissiveIntensity: 2.2 }]
      : finishes[name];
    const textured = ["warm","cool","amber","unlit"].includes(name);
    return <BoxBatch key={name} boxes={boxes} color={color}
      material={textured ? { ...material, map: wallMap, emissiveMap: wallMap } : material}
      casts={["limestone", "dark", "carpet"].includes(name)} />;
  });
}
