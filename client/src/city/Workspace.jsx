import { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import { CatmullRomCurve3, Vector3 } from "three";
import gsap from "gsap";
import { Block, BoxBatch } from "./Geometry";
import { Panel } from "./BuildingShell";
import { Workstation } from "./Workstation";
import { threshold } from "./Entrance";

const sides=[-1,1];
const range=n=>Array.from({length:n},(_,i)=>i);

// Desk finish, floor, seating plan, lighting and the room behind the glass.
const studios={
  hq:["#f6f2e6","#c6b59e","bench","rail","Strategy room"],
  ai:["#d7e3ea","#536475","pods","rail","Automation lab"],
  web:["#f5f5f2","#8897a3","mixed","rail","Design review"],
  branding:["#e8c89d","#d4bd9a","mixed","pendant","Colour studio"],
  marketing:["#edeee9","#97877c","bench","pendant","Campaign room"],
  erp:["#dce1e6","#646a7c","rows","rail","Systems review"],
  seo:["#f2d9ab","#acac91","rows","pendant","Research room"],
  apps:["#efebf5","#a9a7ba","pods","pendant","Device testing"],
  traditional:["#d9ae82","#c6ad91","bench","grid","Print review"]
};

function Windows({h,width,count,position,angle=0}){
  return <group position={position} rotation-y={angle}>
    <Block size={[width,h,.022]} position={[0,h/2,0]} castShadow={false}>
      <meshStandardMaterial color="#99cfee" metalness={.35} roughness={.12} transparent opacity={.13} depthWrite={false}/>
    </Block>
    <BoxBatch color="#263542" boxes={[
      ...range(count+1).map(i=>[width*(i/count-.5),h/2,0,.062,h,.094]),
      ...[.07,h-.07].map(y=>[0,y,0,width,.14,.11]) ]}/>
  </group>;
}

function Cabin({h,finish,Plant,b,screen}){
  return <group position={[3.02,0,0]}>
    <Windows h={h} width={6} count={4} position={[0,0,0]} angle={-Math.PI/2}/>
    <BoxBatch color="#e3f3fb" material={{transparent:true,opacity:.44,depthWrite:false}}
      boxes={[.98,1.05,1.12].map(y=>[0,y,0,.031,.035,5.94])}/>
    <BoxBatch color="#728390" boxes={[[0,1.11,.17,.16,.51,.032],[0,1.11,-.17,.16,.51,.032]]}/>
    <Block position={[1.41,.74,0]} size={[1.04,.085,2.6]} color={finish}/>
    <BoxBatch color="#384251" boxes={sides.flatMap(s=>[
      [1.41,.35,s*1,.83,.7,.065],...[.56,2.26].flatMap(x=>[
        [x,.46,s*.62,.49,.08,.48],[x+(x<1?-.22:.22),.73,s*.62,.07,.55,.47],
        [x,.22,s*.62,.052,.44,.052],[x,.04,s*.62,.46,.045,.42]])])}/>
    <group position={[1.39,.78,.01]} scale={.31}><Plant x={0} z={0}/></group>
    <Plant x={2.18} z={-2.38}/>
    <group position={[-.058,2.28,0]} rotation-y={-Math.PI/2}>
      <Panel title={screen} position={[0,0,0]} width={1.99} height={.36} color={b.accent}/>
    </group>
    <group position={[1.37,1.93,2.91]} rotation-y={Math.PI}>
      <Panel title={b.name} position={[0,0,0]} width={2.21} height={.55} color={b.accent}/>
    </group>
  </group>;
}

// Shared coordinates with the reception floor. The open portal is 2.2m wide.
export function Workspace({office,Plant,Floor,building:b,h,wall,staff,enter,active}) {
  const frame="#283540";
  const [finish,carpet,layout,lamp,screen] = studios[b.id];
  return <>
    <BoxBatch color={wall} boxes={[
      [-5.34,h/2,-5.55,1.12,h,.14],[1.66,h/2,-5.55,8.48,h,.14],
      [-3.68,(h+2.6)/2,-5.55,2.2,h-2.6,.14],
      [-5.84,h/2,-8.56,.12,h,6.1]
    ]}/>
    <group position={[-3.68,0,-5.55]} onClick={e=>{
      e.stopPropagation();
      if(active && e.delta<5)enter();
    }}>
      <BoxBatch color={frame} boxes={[[-1.1,1.3,0,.09,2.6,.29],[1.1,1.3,0,.09,2.6,.29],[0,2.62,0,2.3,.12,.29]]}/>
      <Panel title="WORKSPACE  →" width={2.2} height={.44} position={[0,2.98,.105]} color={b.accent}/>
      <mesh position-y={1.3}><planeGeometry args={[2.15,2.58]}/><meshBasicMaterial colorWrite={false} depthWrite={false}/></mesh>
      <Block position={[0,.012,0]} size={[2.1,.02,.13]}><meshBasicMaterial color={b.accent}/></Block>
    </group>
    <group position={[0,0,-8.57]}>
      <group position={[0,0,-.18]}><Floor color={carpet} wood={staff.wood} depth={5.68}/></group>
      <Block position={[0,h,0]} size={[11.8,.09,6.05]} color="#f0eee8"/>
      <Windows h={h} width={11.8} count={8} position={[0,0,-3.02]}/>
      <Windows h={h} width={6} count={4} position={[5.84,0,0]} angle={-Math.PI/2}/>
      <Cabin {...{h,finish,Plant,b,screen}}/>
      <BoxBatch color={staff.wood?"#d1b48e":"#e4e6e5"} boxes={range(lamp==="rail"?24:9).map(i=>
        [(i+.5)*11.7/(lamp==="rail"?24:9)-5.85,h-.09,0,.05,.105,5.95])}/>
      <BoxBatch color={frame} boxes={[-1.74,0,1.74].flatMap(z=>[
        [.04,h-.39,z,5.8,.066,.115],...sides.map(d=>[2.48*d,h-.2,z,.012,.4,.012])])}/>
      <BoxBatch color="#fffff2" material={{emissive:"#fff7e8",emissiveIntensity:1.4}}
        boxes={[-1.74,0,1.74].map(z=>[.04,h-.427,z,5.7,.015,.096])}/>
      {lamp==="pendant" && sides.map(side=><mesh key={side} position={[-2.4,h-.51,1.74*side]}>
        <cylinderGeometry args={[.28,.38,.18,28]}/><meshStandardMaterial color={b.accent}/></mesh>)}
      <pointLight userData={{office:true}} position={[-.75,h-.6,-.6]} intensity={23} distance={9} color="#fff5e9"/>
      <pointLight userData={{office:true}} position={[3.9,h-.68,.1]} intensity={17} distance={8} color="#e7f7ff"/>
      {/* Keep the walking route on the west clear and the sightline down the middle open. */}
      {sides.map((side,row)=>range(3).map(i=>{
        const vacant=i===1;
        const across=layout==="pods" || (layout==="mixed" && row===1);
        const x=[-1.24,.38,2][i];
        const z=side*(i===0?(across?1.32:1.36):(across?1.36:1.2));
        return <Workstation {...staff} key={row+"-"+i} x={x+(across?-.3:0)} z={z}
          angle={across?Math.PI/2:side===1?0:Math.PI}
          finish={finish} divider={layout==="bench"?null:i===1?b.accent:"#d9d8cf"}
          office={office} seat={vacant?{id:b.id,index:row}:null}
          person={2*row+(i===2?1:0)} laptop={!vacant && (layout==="pods"?i===2:row===1 && i===0)}/>;
      }))}
      <Plant x={-2.66} z={-2.42} scale={1.04}/>
      <Plant x={2.81} z={2.53} scale={.75}/>
      <Plant x={-4.9} z={-2.56} scale={.87}/>
    </group>
    <BoxBatch color={frame} boxes={range(5).map(i=>[-5.5,.23+i*.56,-8.54,.51,.054,4.8])}/>
    {["#344458",b.accent,"#dfc190"].map((color,i)=>
      <BoxBatch key={i} color={color} boxes={range(24).map(n=>[-5.46,.47+Math.floor(n/6)*.56,-10.62+(n%6)*.76+i*.14,.31,.42,.125])}/>)}
  </>;
}

export function OfficeWalk({building:b,route,onArrive,reducedMotion}) {
  const {camera,invalidate}=useThree();
  useLayoutEffect(()=>{
    if(!route) return;
    const yaw=b.yaw*Math.PI/180;
    const out=route!=="toOffice";
    const up=new Vector3(0,1,0);
    const point=(x,z)=>new Vector3(x,threshold(b)+1.65,b.depth/2-5.9+z)
      .applyAxisAngle(up,yaw).add(new Vector3(...b.position));
    const points=[[0,0],[-1.96,-.63],[-3.54,-2.93],[-3.68,-5.55],[-3.77,-7.45],[-4.05,-8.57]].map(([x,z])=>point(x,z));
    const path=new CatmullRomCurve3(out?points.reverse():points);
    const pose=camera.clone();
    const rotation=(p,target)=>{pose.position.copy(p);pose.lookAt(target);return pose.quaternion.clone();};
    const start=camera.quaternion.clone();
    const target=out?point(0,-5.36):point(3.6,-8.57);
    target.y-=out?.12:.87;
    const end=rotation(path.getPoint(1),target);
    const state={t:0};
    const render=()=>{
      const t=state.t;
      path.getPointAt(t,camera.position);
      const tangent=path.getTangentAt(t).add(camera.position);
      const facing=rotation(camera.position,tangent);
      const blend=v=>v*v*(3-2*v);
      if(t<.24)camera.quaternion.slerpQuaternions(start,facing,blend(t/.24));
      else camera.quaternion.slerpQuaternions(facing,end,blend(Math.max(0,(t-.63)/.37)));
      invalidate();
    };
    if(reducedMotion){state.t=1;render();onArrive(route);return;}
    const flight=gsap.to(state,{t:1,duration:3.15,ease:"sine.inOut",onUpdate:render,onComplete:()=>onArrive(route)});
    return ()=>flight.kill();
  },[b,route,camera,reducedMotion,onArrive,invalidate]);
  return null;
}
