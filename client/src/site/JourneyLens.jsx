import {useLayoutEffect,useMemo,useRef} from "react";
import { Line } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { PMREMGenerator } from "three";
import {useTheme} from "./Theme";

// Draw the same three symbols as the journey copy inside the refracting lens.
const ring = Array.from({length:49},(_,i)=>[
  -.065+.215*Math.cos(i*Math.PI/24),.065+.215*Math.sin(i*Math.PI/24),0
]);
const symbols = [
  [ring,[[.085,-.085,0],[.31,-.31,0]]],
  [[[-.25,.29,0],[.31,.075,0],[.075,.01,0],[.27,-.21,0],[.15,-.32,0],[-.035,-.095,0],[-.11,-.31,0],[-.25,.29,0]]],
  [[[-.28,-.1,0],[-.32,0,0],[-.3,.13,0],[-.22,.22,0],[-.1,.27,0],[.1,.27,0],[.22,.22,0],[.3,.13,0],[.32,0,0],[.28,-.13,0],[.15,-.22,0],[0,-.245,0],[-.12,-.22,0],[-.3,-.3,0],[-.28,-.1,0]],
   [[-.15,.025,0],[.15,.025,0]]],
];

// Original geometry, lit by Three's procedural studio environment. Redraw only on scroll.
function Diagram({progress,night}){
  const {scene,gl,invalidate,size}=useThree();
  const lens=useRef();
  const points=useRef([]);
  const line=useRef();
  const ink=night?"#b7c6fa":"#223d96";
  const ticks=useMemo(()=>Array.from({length:48},(_,i)=>i*Math.PI/24),[]);
  useLayoutEffect(()=>{
    const room=new RoomEnvironment();
    const generator=new PMREMGenerator(gl);
    const environment=generator.fromScene(room,.03);
    scene.environment=environment.texture;
    room.dispose();
    generator.dispose();
    invalidate();
    return ()=>{
      scene.environment=null;
      environment.dispose();
    };
  },[scene,gl,invalidate]);
  useLayoutEffect(()=>{
    const track=progress.current;
    function draw(){
      const x=Math.max(-2.15,Math.min(2.15,(track.value-.5)*6.45));
      lens.current.position.x=x;
      lens.current.rotation.y=-x*.09;
      lens.current.rotation.z=x*.18;
      line.current.scale.x=(x+2.15)/4.3+.0001;
      points.current.forEach((object,i)=>{
        object.scale.setScalar(1+.28*Math.max(0,1-Math.abs(x-(i-1)*2.15)));
      });
      invalidate();
    }
    track.draw=draw;
    draw();
    return ()=>{track.draw=null;};
  },[progress,invalidate]);
  return <>
    <ambientLight intensity={.5}/>
    <directionalLight position={[-4,6,5]} intensity={2}/>
    <directionalLight position={[4,-2,2]} intensity={1}/>
    <group position={[0,.44,0]}>
      <mesh><boxGeometry args={[6.9,.022,.015]}/><meshBasicMaterial color={ink} transparent opacity={.36}/></mesh>
      <group position={[-2.15,0,.02]} ref={line}>
        <mesh position-x={2.15}><boxGeometry args={[4.3,.04,.02]}/><meshBasicMaterial color="#f25e23"/></mesh>
      </group>
      {[-2.15,0,2.15].map((x,i)=><group key={x} position={[x,0,.05]} ref={el=>points.current[i]=el}>
        <mesh><ringGeometry args={[.55,.57,64]}/><meshBasicMaterial color={ink}/></mesh>
        <mesh><circleGeometry args={[.55,64]}/><meshBasicMaterial color={night?"#101010":"#eff3ff"}/></mesh>
        <group position-z={.04}>
          {symbols[i].map((path,j)=><Line key={j} points={path} color={night?"#ff864c":"#c43e0b"}
            lineWidth={Math.max(2,size.width*.006)} toneMapped={false}/>)}
        </group>
      </group>)}
      <group ref={lens} position-z={.86} rotation-x={-.21}>
        <mesh>
          <torusGeometry args={[.98,.103,24,96]}/>
          <meshStandardMaterial color="#ced7e9" metalness={.96} roughness={.18}/>
        </mesh>
        <mesh position-z={.048}>
          <torusGeometry args={[.896,.023,14,96]}/>
          <meshStandardMaterial color="#f57633" metalness={.58} roughness={.26}/>
        </mesh>
        <mesh scale={[.89,.89,.24]}>
          <sphereGeometry args={[1,64,32]}/>
          <meshPhysicalMaterial color="#d8ebff" transmission={1} transparent opacity={.42} roughness={.04} thickness={.39} ior={1.42} envMapIntensity={.14}/>
        </mesh>
        <group rotation-z={.62}>
          <mesh position-y={-1.19}><cylinderGeometry args={[.095,.135,.42,24]}/><meshStandardMaterial color="#ff7131" roughness={.28} metalness={.55}/></mesh>
          <mesh position-y={-1.91}><capsuleGeometry args={[.146,1.04,8,32]}/><meshStandardMaterial color="#203a89" metalness={.5} roughness={.26}/></mesh>
          {[-1.45,-2.35].map(y=><mesh key={y} position-y={y}><cylinderGeometry args={[.15,.15,.05,32]}/><meshStandardMaterial metalness={.85} roughness={.26}/></mesh>)}
        </group>
        {ticks.map((angle,i)=><group key={i} rotation-z={angle}>
          <mesh position-y={1.24}><boxGeometry args={[.012,i%4===0?.12:.047,.01]}/><meshBasicMaterial color={ink}/></mesh>
        </group>)}
      </group>
    </group>
  </>;
}

export default function JourneyLens({progress}){
  const {night}=useTheme();
  return <Canvas orthographic camera={{position:[0,0,8],zoom:1}} frameloop="demand" dpr={[1,1.5]}
    gl={{alpha:true,antialias:true}} resize={{scroll:false}}>
    <Fit progress={progress} night={night}/>
  </Canvas>;
}

function Fit(props){
  const {camera,size}=useThree();
  useLayoutEffect(()=>{
    camera.zoom=Math.min(size.width/8.2,size.height/5.2);
    camera.updateProjectionMatrix();
  },[camera,size]);
  return <Diagram {...props}/>;
}
