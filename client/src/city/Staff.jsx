import { Suspense, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { MathUtils } from "three";

import timings from "./mouthCues.json";

const employees = ["designer","analyst","manager","editor"];
// Centres along the standing host's fixed blouse placket, in metres.
const buttons = [[0,1.29,.137],[-.001,1.246,.147],[-.001,1.202,.148],[-.001,1.158,.146],[0,1.114,.143]];
// Jaw, lip rounding, and lip spread for rests, consonants and vowel groups.
const shapes=[[0,0,.08],[.095,.08,.15],[.31,.68,.03],[.28,0,.49],[.54,.04,.09],[.21,.04,.14]];

function Character({ person=0, host=false, reducedMotion, speech }) {
  const role = host ? host : employees[person % employees.length];
  const {scene} = useGLTF("/staff/"+role+".glb");
  const {model,neck,hands,face}=useMemo(()=>{
    const model=clone(scene);
    const face=[];
    model.traverse(obj=>{
      if(obj.morphTargetDictionary) face.push(obj);
      if(obj.isMesh) obj.frustumCulled=false;
    });
    return {model,face,neck:model.getObjectByName("Neck"),
      hands:["HandL","HandR"].map(name=>model.getObjectByName(name))};
  },[scene]);

  useFrame(({clock},dt)=>{
    const t=clock.elapsedTime+person*1.93;
    const cue=speech?.current;
    const talking=!!cue && !cue.audio.paused;
    const glance=!host && (t%10)>7.4;
    if(!reducedMotion) {
      neck.rotation.y=MathUtils.damp(neck.rotation.y,host ? .07*Math.sin(t*1.1) :
        glance ? .28*Math.sin(t*1.4) : .055*Math.sin(t*2.7),6,dt);
      neck.rotation.x=MathUtils.damp(neck.rotation.x,host ? (talking?.045:.015)*Math.sin(t*4) :
        (glance?.27:.085)+.04*Math.sin(t*2.6),5,dt);
      hands.forEach((hand,i)=>{
        const beat=t*(i?13:17)+i*2;
        const lift=host ? (talking?.14:.025)*(.5+.5*Math.sin(t*3+i)) :
          glance ? (i?.13:.01) : .095*Math.sin(beat);
        hand.rotation.x=MathUtils.damp(hand.rotation.x,-lift,25,dt);
        hand.rotation.y=(i?-1:1)*(glance?.22:.084)*Math.cos(t*2+i);
      });
    }

    // Follow actual playback time, including buffering and cancelled speech.
    let [open,round,smile]=shapes[0];
    if(talking) {
      const ms=cue.audio.currentTime*1000+25;
      const segment=timings[cue.clip]?.find(([start,end])=>start<=ms && ms<end);
      [open,round,smile]=shapes[segment?.[2]??0];
    }
    const blink=reducedMotion?0:Math.max(0,1-Math.abs(t%4.21-.145)/.11);
    for(const mesh of face){
      const weights=mesh.morphTargetInfluences;
      const ids=mesh.morphTargetDictionary;
      weights[ids.Blink]=blink;
      if(host){
        weights[ids.Open]=talking?MathUtils.damp(weights[ids.Open],open,29,dt):0;
        weights[ids.Round]=talking?MathUtils.damp(weights[ids.Round],round,24,dt):0;
        weights[ids.Smile]=MathUtils.damp(weights[ids.Smile],smile,26,dt);
      }
    }
  });
  return <>
    <primitive object={model}/>
    {role==="host" && buttons.map(position=>
      <mesh key={position[1]} position={position} scale={[1,1,.45]}>
        <sphereGeometry args={[.006,12,8]}/>
        <meshStandardMaterial color="#c59952" metalness={.48} roughness={.36}/>
      </mesh>
    )}
  </>;
}

export default function Staff(props) {
  return <Suspense fallback={null}><Character {...props}/></Suspense>;
}
