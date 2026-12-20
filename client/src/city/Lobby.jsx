import { Workspace } from "./Workspace";
import { receptionist } from "./officeGuide";
import FeatureWall from "./FeatureWall";
import { ReceptionDesk, ClientWall, CompanyMark } from "./ReceptionDesk";
import { Suspense, useEffect, useMemo } from "react";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
import { RoundedBox } from "@react-three/drei";
import { Block, BoxBatch, seedGenerator } from "./Geometry";
import { threshold } from "./Entrance";
import { Panel } from "./BuildingShell";
import OfficeDisplay from "./OfficeDisplay";
import { Workstation } from "./Workstation";

const range=n=>Array.from({length:n},(_,i)=>i);
const sides=[-1,1];
const steel="#535967", ink="#192335";
const rooms={
  hq: ["#d6c1a8","#594533","Strategy suite",0],
  ai: ["#263745","#0e293b","Automation lab",1],
  branding: ["#ebdcc7","#af495d","Material library",2],
  erp: ["#949ca7","#293458","Systems control",3],
  web: ["#d8dddf","#396292","Responsive studio",1],
  marketing: ["#766559","#352a34","Campaign studio",2],
  seo: ["#c7bf99","#35523c","Search research",3],
  apps: ["#c8c3d1","#554679","Device lab",0],
  traditional: ["#ccad8b","#993f33","Print workshop",1],
};

function Floor({color,wood,width=11.8,depth=11.82}) {
  const map=useMemo(()=>{
    const c=document.createElement("canvas");
    c.width=c.height=512;
    const ctx=c.getContext("2d"), random=seedGenerator(431);
    ctx.fillStyle=color; ctx.fillRect(0,0,512,512);
    for(let i=0;i<9000;i++){
      ctx.fillStyle=random()<.5?"#fff1":"#0001";
      ctx.fillRect(random()*512,random()*512,wood?random()*80:2,1);
    }
    ctx.fillStyle="#0003";
    for(let row=0;row<(wood?8:2);row++){
      const h=wood?64:256;
      ctx.fillRect(0,row*h,512,2);
      ctx.fillRect(wood?(row%3)*170:0,row*h,2,h);
      if(!wood)ctx.fillRect(256,row*h,2,h);
    }
    const tex=new CanvasTexture(c);
    tex.colorSpace=SRGBColorSpace;
    tex.wrapS=tex.wrapT=RepeatWrapping;
    tex.repeat.set(6,6);
    return tex;
  },[color,wood]);
  useEffect(()=>()=>map.dispose(),[map]);
  return <mesh rotation-x={-Math.PI/2} receiveShadow><planeGeometry args={[width,depth]}/><meshStandardMaterial map={map} roughness={wood?.55:.31}/></mesh>;
}

function Plant({x,z,scale=1}) {
  return <group position={[x,0,z]} scale={scale}>
    <mesh position-y={.32}><cylinderGeometry args={[.29,.21,.64,24]}/><meshStandardMaterial color="#e9e1d3"/></mesh>
    <mesh position-y={.64}><cylinderGeometry args={[.265,.265,.016,24]}/><meshStandardMaterial color="#423227"/></mesh>
    {range(14).map(i=><group key={i} position-y={.58} rotation={[0,i*2.4,0]}>
      <mesh rotation-x={.15+i*.056} position={[0,.66-i*.027,.1+i*.016]} scale={[.097,.74-i*.016,.026]}>
        <sphereGeometry args={[1,10,10]}/>
        <meshStandardMaterial color={["#235442","#5b9346","#39774c"][i%3]}/>
      </mesh>
    </group>)}
  </group>;
}

function Ring({position,r,color,flat=false}){
  return <mesh position={position} rotation-x={flat?Math.PI/2:0}>
    <torusGeometry args={[r,.034,10,48]}/><meshBasicMaterial color={color}/>
  </mesh>;
}

function Screen({x,y,z,w,h,title,color}) {
  return <group position={[x,y,z]}>
    <Block size={[w+.08,h+.08,.09]} color={ink}/>
    <Panel position={[0,0,.05]} title={title} width={w} height={h} artwork="studio" color={color}/>
  </group>;
}

const pigments=["#d57048","#e8bb56","#6d9d80","#44779b","#59466a","#bc5474"];

// Each exhibit faces the centre of the office from the left wall.
function Exhibit({b,topic}) {
  const c=b.accent;
  switch(b.id) {
    case "hq": return <>
      <Block position={[0,.745,.3]} size={[3.7,.13,1.25]} color="#926346"/>
      <BoxBatch color={steel} boxes={sides.map(s=>[s*1.32,.36,.3,.12,.72,1])}/>
      {range(9).map(i=><Block key={i} position={[(i%3-1)*.61,.82+(i===4?.5:.2),.3+(Math.floor(i/3)-1)*.34]}
        size={[.42,i===4?1:.4,.26]} color={i===4?c:"#ede2cd"}/>)}
      <Panel title="ASKREATIVE CITY" position={[0,2.47,-.48]} width={3.3} height={.53} color={c}/>
    </>;
    case "ai": return <>
      <Block position={[0,.39,.25]} size={[2.48,.78,1.2]} color={steel}/>
      <group position={[-.58,.82,.26]}>
        {[[0,0],[.46,.95],[1.33,.8],[1.52,.45]].map(([x,y],i)=>
          <mesh key={i} position={[x,y,0]}><sphereGeometry args={[.154,20,16]}/><meshStandardMaterial color={c} metalness={.44}/></mesh>)}
        {[[.23,.47,1.04,-.45],[.9,.875,.88,-1.74],[1.43,.625,.4,-2.65]].map(([x,y,h,a],i)=>
          <Block key={i} position={[x,y,0]} size={[.18,h,.22]} rotation-z={a} color="#f2f5fa"/>)}
      </group>
      {range(3).map(i=><Ring key={i} position={[0,1.56,-.44]} r={.8+i*.23} color={i===topic?c:"#356176"}/>)}
    </>;
    case "branding": return <>
      <BoxBatch color="#edcdab" boxes={[.55,1.36,2.17].map(y=>[0,y,0,4.2,.055,.66])}/>
      {range(18).map(i=><Block key={i} position={[(i%6-2.5)*.64,.85+Math.floor(i/6)*.81,.02]}
        size={[.43,.54,.32]} rotation-y={.23} color={pigments[(i+Math.floor(i/6)+topic)%6]}/>)}
    </>;
    case "erp": return <>
      {range(4).map(i=><group key={i} position={[(i-1.5)*.96,0,.06]}>
        <Block position={[0,1.35,0]} size={[.91,2.7,.9]} color="#172133"/>
        <BoxBatch color="#445066" boxes={range(13).map(j=>[0,.24+j*.175,.46,.77,.138,.03])}/>
        <BoxBatch color="#6fffe1" material={{emissive:"#48ffff"}} boxes={range(13).map(j=>[-.3,.24+j*.175,.487,.065,.032,.024])}/>
        <Panel title={["CRM","STOCK","SALES","HR"][i]} position={[0,2.52,.46]} width={.74} height={.2} color={c}/>
      </group>)}
    </>;
    case "web": return <>
      {["Desktop","Tablet","Mobile"].map((title,i)=><Screen key={title} title={title} color={c} x={[-.99,.66,1.62][i]} y={1.8} z={0} w={[1.97,.92,.58][i]} h={[1.18,1.4,1.22][i]}/>)}
    </>;
    case "marketing": return <>
      <Screen x={0} y={1.62} z={-.35} w={3.1} h={2.32} title="ON AIR" color={c}/>
      {sides.map(s=><group key={s} position={[s*1.56,0,.85]}>
        <Block position={[0,.82,0]} size={[.046,1.64,.046]} color={ink}/>
        <Ring position={[0,1.96,0]} r={.37} color="#fff4d4"/>
        <BoxBatch color={ink} boxes={range(3).map(i=>[0,.04,0,.63,.045,.04,i*1.047])}/>
      </group>)}
    </>;
    case "seo": return <>
      {range(7).map(i=><Block key={i} position={[(i-3)*.51,.19+i*.165,0]} size={[.44,.38+i*.33,.5]} color={i===topic+4?c:"#629269"}/>)}
      <Ring position={[-1,2,0]} r={.49} color="#fff8cb"/>
      <Block position={[-.46,1.46,0]} rotation-z={.785} size={[.08,.61,.08]} color="#ecdcaa"/>
    </>;
    case "apps": return <>
      {range(3).map(i=><group key={i} position={[(i-1)*1.27,0,0]}>
        <mesh position-y={.48}><cylinderGeometry args={[.49,.49,.96,36]}/><meshStandardMaterial color="#ded7e7"/></mesh>
        <Screen title={["Android","iOS","Teams"][i]} x={0} y={1.78} z={0} w={.72} h={1.51} color={i===topic?c:"#6580a4"}/>
        <Block position={[0,2.45,.056]} size={[.24,.043,.01]} color={ink}/>
      </group>)}
    </>;
    case "traditional": return <>
      <Block position={[0,.83,.07]} size={[3.55,1.66,1.1]} color="#d5c5ae"/>
      <Block position={[0,1.24,.64]} size={[3.23,.51,.1]} color={ink}/>
      {range(4).map(i=><mesh key={i} position={[(i-1.5)*.78,1.81,0]} rotation-z={Math.PI/2}>
        <cylinderGeometry args={[.19,.19,.76,24]}/><meshStandardMaterial color={["#149abc","#df5089","#eab94c","#292931"][i]}/>
      </mesh>)}
      <Screen title="PRINT" x={0} y={.86} z={.84} w={1.76} h={.81} color={c}/>
    </>;
  }
}

export default function Lobby({office,openOffice,atReception,speech,building:b,topic,onTopic,reducedMotion}) {
  const floor=threshold(b);
  const h=b.groundHeight-floor-.62;
  const [stone,wall,label,person]=rooms[b.id];
  const wood=["hq","branding","seo","traditional"].includes(b.id);
  const {accent:c,id}=b;
  const active=topic??0;
  const staff={accent:c,reducedMotion,wood};
  return <group position={b.position} rotation-y={b.yaw*Math.PI/180}>
    <group position={[0,floor,b.depth/2-5.9]}>
      <pointLight userData={{office:true}} position={[0,2.52,-.84]} intensity={5.1} color="#ffe7ce" distance={7}/>
      <hemisphereLight intensity={1.62} color="#fff4e7" groundColor="#ccc2b4"/>
      <Floor color={stone} wood={wood}/>
      <Block position={[0,h,.14]} size={[11.8,.09,11.52]} color={wood?"#f9ead7":"#aeb5c1"}/>
      <Workspace office={office} Plant={Plant} Floor={Floor} building={b} h={h} wall={wall} staff={staff} active={atReception} enter={openOffice}/>
      {sides.map(s=><group key={s}>
        <Block position={[s*5.84,h/2,.15]} size={[.12,h,11.52]} color={wall}/>
        <Block position={[s*3.73,h/2,5.58]} size={[4.2,h,.14]} color={wall}/>
        <Block position={[s*1.58,h/2,5.57]} size={[.12,h,.18]} color={steel}/>
        {s>0 && <FeatureWall building={b} side={s} height={h}/>}
        <Block position={[s*2.14,h/2,-5.41]} size={[.025,h,.04]}><meshBasicMaterial color={c}/></Block>
        <Plant x={s*5.12} z={-3.52} scale={1.43}/>
        <Plant x={s*2.17} z={4.73} scale={1.16}/>
        {s>0 && <Plant x={3.17} z={-4.46} scale={1.05}/>}
        {s>0 && <Workstation {...staff} x={2.02} z={-3.94} angle={-1.17} person={person}/>}
        <Workstation {...staff} x={s*3.73} z={3.11} angle={s*3.87} laptop person={s<0?(person+2)%4:(person+3)%4}/>
        <group position={[s*3.8,2.05,5.48]} rotation-y={Math.PI}>
          <Screen x={0} y={0} z={0} w={1.97} h={1.25} color={s<0?c:stone} title={s<0?"ASKREATIVE":label}/>
        </group>
      </group>)}
      <Block position={[0,h-.25,5.58]} size={[3.15,.5,.15]} color={wall}/>
      <ReceptionDesk role={receptionist(id)} accent={c} wood={wood} speech={speech} reducedMotion={reducedMotion}/>
      <OfficeDisplay building={b} topic={topic} onTopic={onTopic}/>
      <group position={[-5.13,0,0]} rotation-y={Math.PI/2} onClick={e=>{
        e.stopPropagation();
        if(e.delta<5)onTopic((active+1)%b.services.length);
      }}>
        <Exhibit b={b} topic={active}/>
        <Panel title={b.services[active].title} position={[0,3.08,-.41]} width={3.16} height={.47} color={c}/>
      </group>
      <group position={[5.12,0,0]} rotation-y={-Math.PI/2}>
        <ClientWall/>
        <RoundedBox position={[0,.38,.24]} args={[3.26,.36,1.02]} radius={.118}><meshStandardMaterial color={stone}/></RoundedBox>
        <RoundedBox position={[0,.8,-.19]} args={[3.26,.86,.31]} radius={.11}><meshStandardMaterial color={c}/></RoundedBox>
        <mesh position={[0,.42,1.56]}><cylinderGeometry args={[.64,.64,.085,32]}/><meshStandardMaterial color="#c8a882"/></mesh>
        <Block position={[0,.21,1.56]} size={[.28,.42,.28]} color={ink}/>
        {sides.map(s=><Plant key={s} x={s*2.6} z={.16} scale={.84}/>)}
      </group>
      {["ai","hq","apps","marketing"].includes(id)
        ? [-2.8,0,2.8].map(z=><Ring key={z} position={[0,h-.18,z]} r={id==="apps"?1.18:.95} color="#fff5dc" flat/>)
        : <BoxBatch boxes={range(6).map(i=>[(i-2.5)*1.84,h-.083,0,.126,.046,10.68])} color="#fff9e1" material={{emissive:"#fff5d7",emissiveIntensity:1.5}}/>}
      {[1].map(s=><group key={s} position={[s*4.15,0,-4.95]}>
        <Block position={[0,.55,0]} size={[1.49,1.1,.54]} color={wood?"#c38e62":"#758193"}/>
        <BoxBatch color={ink} boxes={range(3).map(i=>[0,.21+i*.33,.284,.42,.033,.025])}/>
        {range(9).map(i=><Block key={i} position={[(i-4)*.124,1.31,0]} size={[.106,.41,.32]} color={pigments[(i+person)%6]}/>)}
      </group>)}
      {id==="seo" && range(6).map(i=><Plant key={i} x={i-2} z={-4.98} scale={.68}/>)}
      {id==="branding" && range(6).map(i=><group key={i} position={[(i-2.5)*.59,h,-4.25]}>
        <Block position={[0,-.11,0]} size={[.017,.22,.017]} color={ink}/>
        <Block position={[0,-.36,0]} size={[.42,.41,.42]} rotation-y={.45} color={pigments[i]}/>
      </group>)}
      {id==="erp" && <BoxBatch color="#677fb5" boxes={range(7).map(i=>[0,h-.11,i*1.46-4.38,11.45,.07,.07])}/>}
      <group position={[0,3.18,-5.36]} scale={1.38}>
        <Suspense fallback={null}><CompanyMark/></Suspense>
      </group>
    </group>
  </group>;
}
