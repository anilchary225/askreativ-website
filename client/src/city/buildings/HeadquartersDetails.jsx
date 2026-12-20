import { useMemo } from "react";
import { QuadraticBezierCurve3, Vector3 } from "three";
import RaisedLogo from "../RaisedLogo";
import { Block, BoxBatch } from "../Geometry";

const gold = { emissive: "#ffc479", emissiveIntensity: 3 };
const water = { emissive: "#72dcff", emissiveIntensity: 1.65 };
const glass = { transparent: true, opacity: .47, roughness: .1, metalness: .45 };
const metal = { metalness: .76, roughness: .31 };
const range = count => Array.from({ length: count }, (_, i) => i);

export function Sign() {
  return (
    <group position={[0, 52.85, 15.32]} name="AsKreativ Global Solutions sign">
      <Block position={[0,0,0]} size={[25,4.95,.32]} color="#25334a" />
      <Block position={[0,0,.17]} size={[24.76,4.71,.06]}>
        <meshBasicMaterial color="#eef1f5" toneMapped={false} />
      </Block>
      <group position-z={.21}>
        <RaisedLogo src="/askreativ-logo.webp" maxWidth={23.4} maxHeight={4.1} depth={.12} />
      </group>
    </group>
  );
}

export function RoofGarden() {
  return (
    <group position-y={55.4}>
      <BoxBatch boxes={[[0,.45,12,36,.9,.24],[0,.45,-12,36,.9,.24],[-18,.45,0,.24,.9,24],[18,.45,0,.24,.9,24]]} color="#aba494" />
      <BoxBatch boxes={range(32).map(i => [-14 + i%8*2.92,.29,-8+Math.floor(i/8)*3.3,2.8,.31,3.1])} color="#163254" material={metal} />
      {range(5).map(i => <group key={i} position={[12,.03,-9+i*4]}>
        <Block position={[0,.69,0]} size={[3.6,1.38,2.7]} color="#94a2a8" />
        {[-.83,.83].map(x => <mesh key={x} position={[x,1.41,0]}>
          <cylinderGeometry args={[.71,.71,.075,20]} /><meshStandardMaterial color="#273445" />
        </mesh>)}
      </group>)}
      <BoxBatch boxes={range(6).map(i => [-14+5*i,.38,9,4.4,.76,1.4])} color="#877766" />
      <BoxBatch boxes={range(6).map(i => [-14+5*i,1.04,9,4.2,.66,1.25])} color="#527e48" />
    </group>
  );
}

function Fountain() {
  const jet = useMemo(() => new QuadraticBezierCurve3(
    new Vector3(.61,1.68,0), new Vector3(1.95,4.2,0), new Vector3(3.43,.56,0)
  ), []);
  return (
    <group position={[0,0,33]}>
      <mesh rotation-x={-Math.PI/2} position-y={.065} receiveShadow>
        <ringGeometry args={[4.5,12,96]} />
        <meshStandardMaterial color="#454558" roughness={.2} metalness={.52} />
      </mesh>
      {[4.33,11.96].map(r => <mesh key={r} position-y={.105} rotation-x={Math.PI/2}>
        <torusGeometry args={[r,.064,8,96]} /><meshStandardMaterial {...gold} />
      </mesh>)}
      {[[4,.3,.53],[1.68,.85,.88],[1.94,1.4,.18],[.68,1.94,1],[1.03,2.48,.13]].map(([radius,y,h]) => (
        <mesh key={y} position-y={y} castShadow>
          <cylinderGeometry args={[radius,radius,h,64]} /><meshStandardMaterial color="#cbb798" />
        </mesh>
      ))}
      <mesh rotation-x={-Math.PI/2} position-y={.58}>
        <circleGeometry args={[3.84,64]} /><meshStandardMaterial color="#1b7289" emissive="#126b96" roughness={.08} />
      </mesh>
      {range(18).map(i => <mesh key={i} rotation-y={i*Math.PI/9}>
        <tubeGeometry args={[jet,20,.041,5,false]} /><meshStandardMaterial {...water} />
      </mesh>)}
      <pointLight color="#42caff" intensity={85} position={[0,3.6,0]} distance={13} />
    </group>
  );
}

export function ArrivalCourt() {
  return (
    <group>
      <Block position={[0,.035,16.8]} size={[42,.06,9.4]} color="#93877b" />
      <BoxBatch boxes={range(8).map(i => [0,.075*(i+1),20.3-i*.42,16,.15*(i+1),.44])} color="#c4b098" casts />
      <BoxBatch boxes={range(8).map(i => [0,.15*(i+1)-.036,20.53-i*.42,15.86,.022,.032])} color="#dabe8f" material={gold} />
      <Block position={[0,.6,15.94]} size={[16,1.2,1.8]} color="#ab9f8d" />
      <Block position={[0,5.5,18]} size={[14,.19,6]}><meshStandardMaterial color="#9fc5db" {...glass} /></Block>
      <BoxBatch boxes={[-7,-4.67,-2.33,0,2.33,4.67,7].map(x => [x,5.39,18,.12,.21,6])} color="#8f9fac" material={metal} />
      <BoxBatch boxes={[[0,5.45,21,14.22,.28,.19],[-6.7,3.28,19.7,.24,4.21,.24],[6.7,3.28,19.7,.24,4.21,.24]]} color="#a7abad" material={metal} />
      <BoxBatch boxes={[[0,5.33,21.11,14,.045,.04],[-4.51,2.84,15.21,.09,3.26,.11],[4.51,2.84,15.21,.09,3.26,.11]]} color="#ffeab9" material={gold} />
      <BoxBatch boxes={[-3.19,3.19].map(x => [x,2.7,15.05,2.51,3,.07])} color="#75b3ca" material={glass} />
      <BoxBatch boxes={[-4.48,-3.19,-1.91,1.91,3.19,4.48].map(x => [x,2.73,15.14,.09,3.06,.15])} color="#dfba89" material={metal} />
      <BoxBatch boxes={[-1,1].flatMap(side => range(6).map(i => [side*16.5,.57,22+i*4,.16,1.14,.16]))} color="#9b8867" />
      <BoxBatch boxes={[-1,1].flatMap(side => range(6).map(i => [side*16.5,1.13,22+i*4,.24,.22,.24]))} color="#fff1c4" material={gold} />
      {[-5,5].map(x => <pointLight key={x} position={[x,4.9,17.5]} color="#ffba63" intensity={86} distance={16} />)}
      <Block position={[13.1,.64,23.1]} rotation-x={.1} size={[2.65,.13,12.06]} color="#aa9c88" />
      <Block position={[11.24,.6,16.25]} size={[6.52,1.2,1.77]} color="#aa9c88" />
      {[-1,1].map(side => <group key={side} position={[13.1 + side * 1.23,0,0]}>
        <Block position={[0,1.53,23.1]} rotation-x={.1} size={[.06,.07,12.06]} color="#bcab86" />
        <BoxBatch boxes={range(7).map(i => [0,1.66-i*.2,17.1+i*2,.065,.9,.065])} color="#a79580" />
      </group>)}
      <Fountain />
    </group>
  );
}
