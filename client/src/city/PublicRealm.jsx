import { useLayoutEffect, useMemo, useRef } from "react";
import { AdditiveBlending, CanvasTexture, Object3D } from "three";
import { BoxBatch, Block } from "./Geometry";
import { cityDirectory } from "./buildings/catalog";
import { Panel } from "./BuildingShell";

const pathLights = [];
const paving = [];
const lanterns = [];
const pools = [];
const benches = [];
const legs = [];
const strips = [];
const hedges = [];
const courtyards = [];

const kerbs = [];
const driveways = [];
const range = n => Array.from({ length:n },(_,i)=>i);

for(const building of cityDirectory) {
  const { position:[x,,z], depth, yaw, id, accent } = building;
  const angle = yaw*Math.PI/180;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const point = (across,along) => [x+along*sin+across*cos,z+along*cos-across*sin];
  function rect(list,across,y,along,w,h,d) {
    const [px,pz]=point(across,along);
    list.push([px,y,pz,w,h,d,angle]);
  }
  const hq = id==="hq";
  const end = hq?60:50;
  const start = depth/2+2.74;
  const segments=hq ? [[start+2.9,21.1],[45,60]] : [[start,end]];
  const route = [];
  const margin = hq?3.8:2.85;
  for(const [a,b] of segments) {
    const length=b-a;
    if(length<=0) continue;
    const middle=(a+b)/2;
    rect(paving,0,.058,middle,margin*2,.092,length);
    for(const side of [-1,1]) {
      rect(route,side*(margin-.14),.113,middle,.15,.02,length);
      rect(kerbs,side*margin,.09,middle,.17,.115,length);
      for(let along=b-1;along>a+1;along-=6) {
        rect(lanterns,side*(margin+.33),.47,along,.19,.92,.19);
        rect(pathLights,side*(margin+.33),.93,along,.23,.18,.23);
        pools.push([...point(side*(margin+.33),along),5,5,.12]);
      }
    }
    for(let along=b-.55;along>a;along-=1.25) rect(kerbs,0,.106,along,margin*2-.5,.006,.025);
  }
  strips.push({accent,route});
  for(const side of [-1,1]) {
    for(let row=0;row<2;row++){
      const along=end-9-row*10;
      const across=side*17;
      if(hq && row===1) continue;
      rect(hedges,across,.36,along,18,.71,2.2);

      rect(benches,side*7,.5,along,2.1,.11,.61);
      rect(benches,side*7,.83,along+.28,2.1,.44,.09);
      for(const dx of [-.81,.81]) rect(legs,side*7+dx,.25,along,.1,.48,.51);
    }
    rect(courtyards,side*19,.038,end-18,17,.04,20);
  }
  const lotZ=(z>0?29:-32)+z;
  const exitSign=x>0?1:-1;
  driveways.push([x+exitSign*32.75,.045,lotZ,35,.07,5.5]);
  pools.push([x, z, building.width*1.65,building.depth*2.1,.085]);
  pools.push([...point(0,depth/2+2),18,14,.135]);
}

for(const road of [-195,-65,65,195]) for(const block of [-130,0,130]) {
  for(const step of [-37.5,-12.5,12.5,37.5]) for(const side of [-1,1]) {
    pools.push([road+side*8.8,block+step,17,23,.14],[block+step,road+side*8.8,23,17,.14]);
  }
}

function Pools() {
  const mesh=useRef(null);
  const texture=useMemo(()=>{
    const canvas=document.createElement("canvas");
    canvas.width=canvas.height=96;
    const ctx=canvas.getContext("2d");
    const radial=ctx.createRadialGradient(48,48,0,48,48,48);
    radial.addColorStop(0,"rgba(255,195,103,.8)");
    radial.addColorStop(.37,"rgba(255,182,86,.34)");
    radial.addColorStop(1,"rgba(255,170,73,0)");
    ctx.fillStyle=radial;
    ctx.fillRect(0,0,96,96);
    return new CanvasTexture(canvas);
  },[]);
  useLayoutEffect(()=>{
    const pose=new Object3D();
    pose.rotation.x=-Math.PI/2;
    pools.forEach(([x,z,w,d,y],i)=>{
      pose.position.set(x,y,z);
      pose.scale.set(w,d,1);
      pose.updateMatrix();
      mesh.current.setMatrixAt(i,pose.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate=true;
    mesh.current.computeBoundingSphere();
    return ()=>texture.dispose();
  },[texture]);
  return <instancedMesh ref={mesh} args={[undefined,undefined,pools.length]}>
    <planeGeometry/>
    <meshBasicMaterial map={texture} transparent opacity={.29} depthWrite={false} blending={AdditiveBlending}/>
  </instancedMesh>;
}

function Cafe({position}) {
  return <group position={position}>
    <Block position={[0,.14,0]} size={[11,.28,8.5]} color="#937959"/>
    <Block position={[0,4.12,0]} size={[10.6,.33,8.6]} color="#916e51"/>
    <Block position={[0,2,-3.92]} size={[10,4,.18]}><meshStandardMaterial color="#bb9264" emissive="#fa9b48" emissiveIntensity={.67}/></Block>
    <BoxBatch boxes={range(6).map(i=>[i*2-5,2,4,.12,4,.12])} color="#312932"/>
    <BoxBatch boxes={[[0,2,4,10,3.86,.05],[-5,2,0,.06,3.86,8],[5,2,0,.06,3.86,8]]}
      color="#9cb2c4" material={{transparent:true,opacity:.24,metalness:.54,roughness:.15}}/>
    <Block position={[0,1,0]} size={[7,1.5,1]} color="#ae774b"/>
    <Panel title="CAFÉ" color="#ffce8a" position={[0,4.15,4.34]} width={5} height={1.09}/>
    <BoxBatch boxes={range(17).map(i=>[i*.61-4.88,3.32-.34*Math.sin(i*Math.PI/16),4.45,.11,.11,.11])}
      color="#ffe7bc" material={{emissive:"#ffbd65",emissiveIntensity:4}}/>
    {[-3,0,3].map(x=><group key={x} position={[x,0,7]}>
      <mesh position-y={.75}><cylinderGeometry args={[.77,.77,.1,20]}/><meshStandardMaterial color="#a87341"/></mesh>
      <mesh position-y={1.29}><cylinderGeometry args={[.05,.08,2.58,8]}/><meshStandardMaterial color="#ddd0b5"/></mesh>
      <mesh position-y={2.65}><coneGeometry args={[1.25,.62,12]}/><meshStandardMaterial color="#cc8a57"/></mesh>
      <BoxBatch boxes={[-1,1].flatMap(s=>[[s,.46,0,.46,.09,.51],[1.2*s,.72,0,.08,.5,.5],[s,.23,0,.2,.46,.2]])} color="#b09a81"/>
    </group>)}
  </group>;
}

function RoadSigns() {
  return cityDirectory.map(b => (
    <group key={b.id} position={b.position} rotation-y={b.yaw*Math.PI/180}>
      <group position={[6.4,0,b.id==="hq"?57.6:47.6]}>
        <Block position={[0,1.18,0]} size={[.21,2.36,.21]} color="#354357"/>
        <Block position={[0,.14,0]} size={[.78,.28,.78]} color="#aaa193"/>
        {[-1,1].map(side=><group key={side} position={[side*.66,2.86,0]} rotation-y={side*1.29}>
          <Block size={[4.45,1.46,.14]} color="#152134"/>
          <Panel title={b.name} width={4.32} height={1.15} position={[0,.045,.08]} color="#f6f9ff"/>
          <Block size={[4.3,.12,.04]} position={[0,-.61,.08]}><meshBasicMaterial color={b.accent}/></Block>
        </group>)}
      </group>
    </group>
  ));
}

export default function PublicRealm({night}){
  return <>
    <RoadSigns/>
    <BoxBatch boxes={driveways} color="#4c5057"/>
    <BoxBatch boxes={courtyards} color="#67775a"/>
    <BoxBatch boxes={paving} color="#b8ad97"/>
    <BoxBatch boxes={kerbs} color="#686866"/>
    <BoxBatch boxes={hedges} color="#3e6634"/>
    <BoxBatch boxes={lanterns} color="#383b45"/>
    <BoxBatch boxes={pathLights} color="#ffe6ac" material={{emissive:"#ffd898",emissiveIntensity:3.8}}/>
    <BoxBatch boxes={benches} color="#aa7347"/>
    <BoxBatch boxes={legs} color="#353536"/>
    {strips.map(({accent,route},i)=><BoxBatch key={i} boxes={route} color={accent} material={{emissive:accent,emissiveIntensity:1.55}}/>)}
    <Cafe position={[-29,0,4]}/>
    <Cafe position={[-153,0,127]}/>
    <Cafe position={[154,0,-133]}/>
    {night && <Pools/>}
  </>;
}
