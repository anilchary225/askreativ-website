import { Entrance } from "./Entrance";
import { useEffect, useMemo, useState } from "react";
import { Html, RoundedBox, useCursor } from "@react-three/drei";
import { CanvasTexture, SRGBColorSpace } from "three";
import { Block, BoxBatch } from "./Geometry";
import { OfficeLayers, towerParts } from "./OfficeLayers";

const range = n => Array.from({ length:n }, (_,i) => i);
const steel = "#9aabbb";
const glow = color => ({ emissive:color, emissiveIntensity:2.7 });

export function Panel({ title, position, width, height, color, artwork }) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = Math.max(80, Math.round(1024 * height / width));
    const ctx = canvas.getContext("2d");
    const h = canvas.height;
    ctx.fillStyle = "#0c1829";
    ctx.fillRect(0,0,1024,h);
    if (artwork) {
      const gradient = ctx.createLinearGradient(0,0,1024,h);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, "#201646");
      ctx.fillStyle = gradient;
      ctx.fillRect(0,0,1024,h);
      for (let i=0;i<34;i++) {
        ctx.beginPath();
        ctx.strokeStyle = "#fff9dc88";
        ctx.lineWidth = 3;
        ctx.moveTo(0,h*.8+i*5);
        ctx.bezierCurveTo(340,h*.1+i*6,700,h*1.4-i*5,1024,h*.15+i*5);
        ctx.stroke();
      }
      if (artwork === "web") {
        ctx.fillStyle = "#eeeeff";
        ctx.fillRect(0,0,1024,55);
        ["#e45c47","#f6ad57","#36b897"].forEach((shade,i) => {
          ctx.fillStyle = shade;
          ctx.beginPath(); ctx.arc(28+i*32,28,10,0,Math.PI*2); ctx.fill();
        });
      }
    }
    ctx.font = "600 " + Math.min(115,h*.59) + "px 'Oswald Variable', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = artwork ? "#fff" : color;
    ctx.fillText(title,512,artwork ? h*.34 : h*.53,953);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    return map;
  },[title,width,height,color,artwork]);
  useEffect(() => () => texture.dispose(),[texture]);
  return <mesh position={position}>
    <planeGeometry args={[width,height]} />
    <meshBasicMaterial map={texture} color={[1.9,1.9,1.9]} />
  </mesh>;
}

function Signature({ building: b }) {
  const { id, width:w, depth:d, height:h, accent:c } = b;
  const front = d/2;
  const neon = glow(c);
  switch (id) {
    case "ai":
      return <>
        {[-1,1].map(side => <group key={side} position={[side*8.8,0,0]}>
          <mesh position-y={h/2} castShadow>
            <cylinderGeometry args={[2.25,2.25,h,32]} />
            <meshStandardMaterial color="#335c71" roughness={.14} metalness={.7}/>
          </mesh>
          {range(9).map(i => <mesh key={i} position-y={4.5+i*3.6}>
            <cylinderGeometry args={[2.29,2.29,.11,32]} /><meshStandardMaterial {...neon}/>
          </mesh>)}
        </group>)}
        <group position={[10,0,front+6]}>
          <BoxBatch boxes={[[0,2,0,.14,4,.14]]} color={steel}/>
          {range(6).map(i => <group rotation-z={i*Math.PI/3} position-y={4} key={i}>
            <mesh position-y={1.6}><cylinderGeometry args={[.07,.07,3.2,8]}/><meshStandardMaterial {...neon}/></mesh>
            <mesh position-y={3.2}><sphereGeometry args={[.43,16,12]}/><meshStandardMaterial {...neon}/></mesh>
          </group>)}
        </group>
      </>;
    case "branding":
      return <>
        {[-1,1].flatMap(side => range(4).map(i =>
          <Block key={side+":"+i} position={[side*(10.4+i*.85),h/2,front+.5+i*.15]}
            rotation={[0,side*.42,side*(i%2 ? .15 : -.15)]} size={[.78,h,.83]} color={i===2?c:"#f1e7dc"}/>))}
        <group position={[-7,3.65,front+6]}>
          <mesh rotation={[.4,.5,.3]}><torusKnotGeometry args={[2.25,.54,84,8,2,3]}/><meshStandardMaterial color={c} {...neon} flatShading/></mesh>
          <Block position={[0,-3.27,0]} size={[4,.76,4]} color={steel}/>
        </group>
      </>;
    case "erp":
      return <>
        {[-1,1].map(side => <BoxBatch key={side} color={c} material={neon}
          boxes={range(5).map(i=>[side*5,.64+i*1.24,front+4,1.18,1.18,1.18])}/>)}
        <BoxBatch boxes={range(9).map(i=>[i*1.24-4.96,6.84,front+4,1.18,1.18,1.18])} color={c} material={neon}/>
      </>;
    case "marketing":
    case "web":
      return <>
        {id==="web" && <BoxBatch boxes={[[0,h,front,31,.75,2],[-15,h/2,front,.85,h,2],[15,h/2,front,.85,h,2]]} color="#f6eddf"/>}
        <group position={[0,10,front+1]}>
          <RoundedBox args={[14.5,7.7,.62]} radius={.29}><meshStandardMaterial color={steel}/></RoundedBox>
          <Panel title={id==="web" ? "</>" : "ON AIR"} position={[0,0,.32]} width={14} height={7} color={c} artwork={id}/>
        </group>
        {id==="marketing" && [-1,1].map(sign=><mesh key={sign} position={[sign*7,10,front+.25]} rotation-y={sign>0 ? 0 : -Math.PI/2}>
          <cylinderGeometry args={[1.08,1.08,7,24,1,true,0,Math.PI/2]}/><meshStandardMaterial {...neon}/>
        </mesh>)}
      </>;
    case "seo":
      return <group position={[-8,0,front+5]}>
        <BoxBatch boxes={[2,3.6,5.4,7.2].map((y,i)=>[i*1.3-2,y/2,0,1,y,1])} color={c} material={neon}/>
        <mesh position={[2,8,.7]}><torusGeometry args={[1.5,.16,8,32]}/><meshStandardMaterial {...neon}/></mesh>
        <Block position={[3.56,6.45,.7]} rotation-z={.785} size={[.29,1.65,.29]} color="#e1d9cd"/>
      </group>;
    case "apps":
      return <>
        <BoxBatch boxes={[[0,h+.12,11.9,43,.18,.18],[0,h+.12,-11.9,43,.18,.18],[-21.4,h+.12,0,.18,.18,24],[21.4,h+.12,0,.18,.18,24]]} color={c} material={neon}/>
        <Block position={[0,h,0]} size={[43,.2,24]} color={steel}/>
        <group position={[8,3.8,front+4]}>
          <RoundedBox args={[3.6,7.5,.55]} radius={.25}><meshStandardMaterial color="#13151d" /></RoundedBox>
          <Panel title="Apps" position={[0,0,.29]} width={3.22} height={6.98} artwork="apps" color={c}/>
          <Block position={[0,3.2,.32]} size={[1,.2,.05]} color="#11121a"/>
        </group>
      </>;
    case "traditional":
      return <>
        {range(33).map(i=><Block key={i} position={[i*.8-12.8,3.82,front+1.5]} rotation-x={.22} size={[.8,.14,3.1]} color={i%2?c:"#fff3ca"}/>)}
        <group position={[-10,0,front+5]}>
          <BoxBatch boxes={[-4,4].map(x=>[x,3,0,.27,6,.3])} color={steel}/>
          <Block position={[0,5.45,0]} size={[12.2,6.2,.3]} color="#172136"/>
          <Panel position={[0,5.45,.16]} width={12} height={6} title="PRINT" color={c} artwork="print"/>
        </group>
      </>;
  }
}

export default function BuildingShell({building:b, interior, selected, onSelect, door}) {
  const [hovered,setHovered] = useState(false);
  useCursor(hovered);
  const tower = useMemo(()=>towerParts(b),[b]);
  const {width:w, depth:d, height:h, accent:c} = b;
  const front = d/2;
  const roofWidth = b.id==="seo" ? w-15 : w;
  const roofDepth = b.id==="seo" ? d-15 : d;
  return <group position={b.position} rotation-y={b.yaw*Math.PI/180}
    onPointerOver={onSelect ? e=>{e.stopPropagation();setHovered(true);} : undefined} onPointerOut={()=>setHovered(false)}
    onClick={onSelect ? e=>{e.stopPropagation();if(e.delta<4 && !selected) onSelect(b);} : undefined}>
    <group visible={!interior}><OfficeLayers tower={tower} accent={c}/></group>
    <BoxBatch boxes={[-1,1].flatMap(side=>[[0,h+.3,side*roofDepth/2,roofWidth,.6,.19],[side*roofWidth/2,h+.3,0,.19,.6,roofDepth]])} color={steel}/>
    <BoxBatch boxes={range(8).map(i=>[(i%4-1.5)*2.43,h+.22,-roofDepth*.27+Math.floor(i/4)*1.8,2.35,.32,1.7])} color="#1a3354" material={{metalness:.65,roughness:.25}}/>
    <BoxBatch boxes={[-1,1].map(side=>[side*4,h+.59,roofDepth*.24,3,1.18,2.1])} color="#aaaeb0"/>
    {[-4,4].map(x=><mesh key={x} position={[x,h+1.21,roofDepth*.24]}><cylinderGeometry args={[.8,.8,.08,18]}/><meshStandardMaterial color="#212534"/></mesh>)}
    <BoxBatch boxes={range(4).map(i=>[0,.09+i*.07,front+2.4-i*.62,8,.14+i*.14,.64])} color="#c4b69d"/>
    <Entrance building={b} door={door}/>
    <Block position={[0,3.58,front+1.47]} size={[8,.15,3.2]} color={steel}/>
    <BoxBatch boxes={[[0,3.55,front+3.09,8,.062,.075]]} color={c} material={glow(c)}/>
    <Panel position={[0,4.28,front+.53]} title={b.name.toUpperCase()} width={Math.min(w-2,16)} height={1.22} color={c}/>
    <Signature building={b}/>
    {hovered && !selected && <Html center position={[0,h+2,0]} style={{pointerEvents:"none"}}><span className="city-hover-label">{b.name}</span></Html>}
  </group>;
}
