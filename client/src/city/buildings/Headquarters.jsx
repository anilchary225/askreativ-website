import { Entrance } from "../Entrance";
import { useState } from "react";
import { Html, useCursor } from "@react-three/drei";
import building from "./Headquarters.data";
import { ArrivalCourt, RoofGarden, Sign } from "./HeadquartersDetails";

import { OfficeLayers, towerParts } from "../OfficeLayers";

function headquartersParts() {
  const parts = towerParts(building);
  const { height } = building;
  for (const x of [-20.5, 20.5]) for (const z of [-14.5, 14.5]) {
    parts.limestone.push([x, height / 2, z, 1.12, height, 1.24]);
    parts.bronze.push([x * .943, height / 2, z, .25, height, 1.62]);
    parts.light.push([x * .952, height / 2, z * 1.058, .072, height, .08]);
  }
  for (const x of [-14.9, 14.9]) {
    parts.bronze.push([x, 30.62, 15.15, .37, 41.6, .64]);
    parts.light.push([x, 30.62, 15.49, .053, 41.6, .035]);
  }
  return parts;
}

const tower = headquartersParts();

export default function Headquarters({ selected, onSelect, door }) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);
  return (
    <group position={building.position}
      onPointerOver={event => { event.stopPropagation(); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
      onClick={event => {
        event.stopPropagation();
        if (event.delta < 4 && !selected) onSelect(building);
      }}>
      <OfficeLayers tower={tower} />
      <RoofGarden />
      <Sign />
      <ArrivalCourt />
      <Entrance building={building} door={door}/>
      {hovered && !selected && <Html center position={[0, 59, 0]} style={{ pointerEvents: "none" }}>
        <span className="city-hover-label">{building.name}</span>
      </Html>}
    </group>
  );
}
