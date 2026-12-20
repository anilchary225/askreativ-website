import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { advance, gates } from "./drive";

export default function DriveScene({drive,night}) {
  const {scene}=useGLTF("/district.glb");
  const car=useMemo(()=>scene.getObjectByName("Sprint").clone(true),[scene]);
  const markers=useRef([]);
  const {camera,size}=useThree();
  useLayoutEffect(()=>{
    camera.fov=size.width<size.height?74:60;
    camera.updateProjectionMatrix();
  },[camera,size]);
  useFrame((_,delta)=>{
    advance(drive,delta);
    const {x,z,yaw,roll}=drive;
    const s=Math.sin(yaw), c=Math.cos(yaw);
    car.position.set(x,.035,z);
    car.rotation.y=yaw;
    car.getObjectByName("SprintFront").rotation.x=roll;
    car.getObjectByName("SprintRear").rotation.x=roll;
    const distance=Math.max(7,5.4*size.height/size.width);
    camera.position.set(x-s*distance,4.1,z-c*distance);
    camera.lookAt(x+s*5,1.68,z+c*5);
    markers.current.forEach((node,i)=>{ if(node) node.visible=!drive.visited.has(gates[i]); });
  });
  return <>
    <primitive object={car}>
      {night && <pointLight position={[0,1,3]} intensity={18} distance={10} color="#fff6cd"/>}
    </primitive>
    <hemisphereLight intensity={night?.85:.34} color="#fff5e6" groundColor="#a5b2d1"/>
    {gates.map((gate,i)=><group key={gate.name} ref={node=>markers.current[i]=node}
      position={[gate.x,.05,gate.z]} rotation-y={gate.angle}>
      <mesh position-y={2.85} rotation-y={Math.PI/2}>
        <torusGeometry args={[3.16,.085,8,64]}/>
        <meshBasicMaterial color={gate.accent}/>
      </mesh>
      <mesh rotation-x={-Math.PI/2}>
        <ringGeometry args={[2.8,3.1,48]}/>
        <meshBasicMaterial color={gate.accent}/>
      </mesh>
    </group>)}
  </>;
}
