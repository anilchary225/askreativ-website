import { leafWidth } from "./entranceDimensions";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Block, BoxBatch } from "./Geometry";

export const threshold = b => b.id === "hq" ? 1.2 : .58;

export function Entrance({building, door}) {
  const panels = useRef([]);
  const hq = building.id === "hq";
  const width = leafWidth(building);
  const height = hq ? 3 : 2.8;
  useFrame(() => {
    panels.current.forEach((panel, i) => {
      if (panel) panel.position.x = (i ? 1 : -1) * width * (.5 + (door?.current.open ?? 0));
    });
  });
  return <group position={[0,threshold(building),building.depth/2+(hq ? .31 : .21)]}>
    <Block position={[0,height+.07,0]} size={[width*4+.18,.14,.23]} color="#495364"/>
    {[-1,1].map((side,i)=><group key={side} ref={node=>panels.current[i]=node} position={[side*width*.5,height/2,0]}>
      <Block size={[width,height,.046]}>
        <meshStandardMaterial color="#7da4bf" transparent opacity={.68} metalness={.5} roughness={.16}/>
      </Block>
      <BoxBatch color="#bcc7ce" boxes={[-1,1].flatMap(s=>[
        [s*(width/2-.023),0,.02,.046,height,.07],
        [0,s*(height/2-.044),.02,width,.088,.07]
      ])}/>
      <Block position={[0,-.22,.04]} size={[width,.052,.01]}>
        <meshBasicMaterial color={building.accent}/>
      </Block>
      <Block position={[-side*(width/2-.13),-.12,.087]} size={[.035,.68,.05]} color="#dbd5c9"/>
    </group>)}
  </group>;
}
