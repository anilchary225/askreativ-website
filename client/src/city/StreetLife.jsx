import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { AnimationMixer, Group, Matrix4, Object3D, InstancedMesh } from "three";
import { cityDirectory } from "./buildings/catalog";
import { BoxBatch } from "./Geometry";

const streets = [-195,-65,65,195];
const cars = ["Pearl","Azure","Red","Gold","Slate","Silver"];
const plots = [-130,0,130].flatMap(x => [-130,0,130].map(z=>[x,z]));

const blocks = [];
const poles = [];
const signals = [];
const parking = [];
const bays = [];
const fixtures = [];
const vehicles = [];
const people = [];

for (const x of streets) for (const z of streets) {
  for (const sx of [-1,1]) for (const sz of [-1,1]) {
    const px = x + sx*10.42, pz = z + sz*10.42;
    poles.push([px,2.55,pz,.17,5.1,.17]);
    blocks.push([px,4.99,pz,.53,1.42,.53]);
    signals.push({x:px,z:pz,horizontal:sx===sz});
  }
}

for (const [index,[x,z]] of plots.entries()) {
  const rear = z + (z > 0 ? 29 : -32);
  parking.push([x,.054,rear,31,.06,9]);
  for(let bay=0;bay<=11;bay++){
    bays.push([x-13.75+bay*2.5,.094,rear,.085,.014,5]);
    if (bay<11 && bay%4!==2) vehicles.push({
      model:cars[(index+bay)%6], x:x-12.5+bay*2.5,z:rear,y:.09,heading:z>0?Math.PI:0,parked:true,
    });
  }
  for(let side=0;side<4;side++){
    const model = side===1 && index%3===0 ? "Bus" : side===2 ? (index%2?"Bike":"Scooter") : cars[(index*3+side)%6];
    vehicles.push({model,x,z,side,delay:(index*1.37+side*.51)%2.9});
    people.push({model:"Employee"+((index+side)%4),x,z,side,phase:(index*13+side*22)%84});
  }
  for (const sign of [-1,1]) {
    people.push({model:"Employee"+((index+(sign+1)/2)%4),x:x+22+sign*.63,z:z+17,heading:-sign*Math.PI/2,still:true});
  }
}
for(const [index,building] of cityDirectory.entries()) {
  if (building.id==="hq") continue;
  for (const lane of [-1,1]) people.push({
    model:"Employee"+((index+(lane+1)/2)%4), entrance:building, lane, shift:index*3.4
  });
}
for(let i=0;i<6;i++) people.push({model:"Employee"+(i%4), crossing:true,x:streets[1+i%2],z:streets[Math.floor(i/2)]+13.2});
for (const road of streets) for (const block of [-130,0,130]) {
  for(const along of [-37.5,-12.5,12.5,37.5]) for (const offset of [-10.3,0,10.3]) {
    fixtures.push([road+offset,8.86,block+along,1.48,.15,.29],[block+along,8.86,road+offset,.29,.15,1.48]);
    if (!offset) poles.push([road,4.5,block+along,.14,9,.14],[block+along,4.5,road,.14,9,.14]);
  }
}

// Each left-hand lane follows the outside of one city block. Separate
// the two signal phases with amber and clearance, then a pedestrian phase.
const cycleLength = 72;
function signalPhase(t) {
  if(t>=50) return [0,0,1];
  const phase = t%25;
  const light = phase<20 ? 2 : phase<23 ? 1 : 0;
  return t<25 ? [light,0,0] : [0,light,0];
}

function routePosition(side, distance, pose) {
  const arc = Math.PI*5;
  const length = 96+arc;
  const offset = ((distance%length)+length)%length;
  const angle = (side+Math.floor(distance/length))*Math.PI/2;
  const arcAngle = Math.min(arc,offset)/10;
  const u = offset<arc ? 48+10*Math.sin(arcAngle) : 58;
  const v = offset<arc ? 48+10*Math.cos(arcAngle) : 48-(offset-arc);
  pose.position.set(u*Math.cos(angle)+v*Math.sin(angle),.003,v*Math.cos(angle)-u*Math.sin(angle));
  pose.rotation.y = angle+Math.PI/2+arcAngle;
}

function poseActor(actor,time,pose) {
  const t=time%cycleLength;
  pose.rotation.set(0,0,0);
  pose.scale.setScalar(1);
  if(actor.parked || actor.still){
    pose.position.set(actor.x,actor.y??.03,actor.z);
    pose.rotation.y=actor.heading;
    return 0;
  }
  if(actor.entrance) {
    const {position,depth,yaw}=actor.entrance;
    const angle=yaw*Math.PI/180;
    const start=depth/2+.45;
    const length=48-start;
    const progress=(time*1.3+actor.shift+(actor.lane===1?length:0))%(2*length);
    const distance=start+Math.abs(progress-length);
    const across=actor.lane*.66;
    const step=Math.max(0,Math.min(4,Math.floor((depth/2+2.72-distance)/.62)+1));
    pose.position.set(position[0]+distance*Math.sin(angle)+across*Math.cos(angle),
      step ? .14*step : .107, position[2]+distance*Math.cos(angle)-across*Math.sin(angle));
    pose.rotation.y=angle+(progress<length?Math.PI:0);
    return time+actor.shift;
  }
  if(actor.crossing){
    const elapsed=Math.max(0,t-50);
    const sign=Math.floor(time/cycleLength)%2?-1:1;
    pose.position.set(actor.x+sign*(Math.min(26,elapsed*1.3)-13),.09,actor.z);
    pose.rotation.y=sign*Math.PI/2;
    return elapsed>0 && elapsed<20 ? elapsed : 0;
  }
  if(actor.phase!==undefined) {
    const clock=(time*1.3+actor.phase)%168;
    const distance=42-Math.abs(clock-84);
    const angle=actor.side*Math.PI/2;
    pose.position.set(actor.x+distance*Math.cos(angle)+52*Math.sin(angle),.11,
      actor.z+52*Math.cos(angle)-distance*Math.sin(angle));
    pose.rotation.y=angle+(clock<84?Math.PI/2:-Math.PI/2);
    return time+actor.phase;
  }
  const edge=96+5*Math.PI;
  const completed=Math.floor(time/cycleLength)*2;
  const advance=start=>Math.max(0,Math.min(1,(t-start-actor.delay)/17.2));
  const leg=completed+advance(0)+advance(25);
  const distance=leg*edge-actor.headway;
  routePosition(actor.side,distance,pose);
  pose.position.x+=actor.x;
  pose.position.z+=actor.z;
  return leg*edge/(actor.model==="Bus"?2.95:2.03);
}

// Two queues per block, each containing a leading vehicle and a follower.
for(const actor of vehicles.filter(v=>!v.parked)){
  const follower=actor.side%2;
  actor.side-=follower;
  actor.headway=follower ? 20 : 6.4;
  actor.delay=((actor.x+actor.z+390)/130%3)*.42+follower*.55;
}

function makeBatch(source, actors) {
  const batch = new Group();
  const models = new Map();
  for(const actor of actors) {
    if(models.has(actor.model)) continue;
    const root=source.scene.getObjectByName(actor.model).clone(true);
    const mixer=new AnimationMixer(root);
    const action=mixer.clipAction(source.animations.find(a=>a.name===actor.model));
    action.play();
    const instances=actors.filter(item=>item.model===actor.model);
    const meshes=[];
    root.traverse(child=>{
      if(!child.isMesh) return;
      const surface = child.material.clone();
      if(child.name.endsWith("Lights")) surface.color.multiplyScalar(6);
      const mesh=new InstancedMesh(child.geometry,surface,instances.length);
      mesh.frustumCulled=false;
      mesh.castShadow=true;
      batch.add(mesh);
      meshes.push({child,mesh});
    });
    models.set(actor.model,{root,mixer,meshes,instances});
  }
  return {batch,models,initialized:false};
}



function Actors({ closed, reducedMotion, night }) {
  const source=useGLTF("/district.glb");
  const scene=useMemo(()=>makeBatch(source,closed
    ? [...vehicles.filter(v=>v.parked),...people.filter(p=>!p.crossing)]
    : [...vehicles,...people]),[source,closed]);
  const {batch,models}=scene;
  const pose=useMemo(()=>new Object3D(),[]);
  const matrix=useMemo(()=>new Matrix4(),[]);
  const clock=useRef(0);
  useEffect(()=>{
    for(const {meshes} of models.values()) for(const {child,mesh} of meshes)
      if(child.name.endsWith("Lights"))mesh.material.color.setScalar(night ? 7 : .55);
  },[models,night]);
  useFrame((state,delta)=>{
    if(!reducedMotion) clock.current+=Math.min(delta,.15);
    for(const {root,mixer,meshes,instances} of models.values()){
      let changed=false;
      instances.forEach((actor,index)=>{
        // Parked vehicles retain their instance matrices after the first frame.
        if(scene.initialized && actor.parked)return;
        changed=true;
        const phase=poseActor(actor,clock.current+7,pose);
        if(actor.still || (actor.crossing && phase === 0)) {
          for(const joint of root.children) joint.rotation.set(0,0,0);
        } else mixer.setTime(phase%1);
        root.updateMatrixWorld(true);
        pose.updateMatrix();
        for(const {child,mesh} of meshes) {
          matrix.multiplyMatrices(pose.matrix,child.matrixWorld);
          mesh.setMatrixAt(index,matrix);
        }
      });
      if(changed)for(const {mesh} of meshes)mesh.instanceMatrix.needsUpdate=true;
    }
    scene.initialized=true;
  });
  return <primitive object={batch}/>;
}

function Lights({reducedMotion}) {
  const heads=useRef([]);
  const time=useRef(7);
  useFrame((state,delta)=>{
    if(!reducedMotion) time.current+=Math.min(delta,.15);
    const phase=signalPhase(time.current%cycleLength);
    heads.current.forEach((head,index)=>{
      if(head) head.visible=phase[Math.floor(index/3)]===index%3;
    });
  });
  return <>
    <BoxBatch boxes={poles} color="#737d84"/>
    <BoxBatch boxes={blocks} color="#111b21"/>
    <BoxBatch boxes={fixtures} color="#fff4ca" material={{emissive:"#ffe6ae",emissiveIntensity:5}}/>
    {[true,false].flatMap((horizontal,axis)=>["#ff3023","#ffc34a","#30ff98"].map((color,i)=>
      <group key={axis+":"+i} ref={node=>heads.current[axis*3+i]=node}>
        <BoxBatch signal boxes={signals.filter(s=>s.horizontal===horizontal).map(s=>[s.x,5.4-i*.41,s.z,.565,.24,.565])}
          color={color} material={{emissive:color,emissiveIntensity:5}}/>
      </group>))}
  </>;
}

export default function StreetLife({closed,reducedMotion,night}) {
  return <>
    <Lights reducedMotion={reducedMotion}/>
    <BoxBatch boxes={parking} color="#303744"/>
    <BoxBatch boxes={bays} color="#eadfc2"/>
    <Actors closed={closed} night={night} reducedMotion={reducedMotion}/>
  </>;
}
