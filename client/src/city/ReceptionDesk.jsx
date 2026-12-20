import { Suspense } from "react";
import Staff from "./Staff";
import { RoundedBox } from "@react-three/drei";
import RaisedLogo from "./RaisedLogo";
import { Block } from "./Geometry";
import { Panel } from "./BuildingShell";
import { clients } from "./officeGuide";

export function CompanyMark() {
  return <RaisedLogo src="/askreativ-logo.webp" maxWidth={1.28} maxHeight={.28} depth={.025}/>;
}

function Logo({client,x}) {
  return <group position={[x,2.06,-.65]}>
    <RaisedLogo src={client.src} maxWidth={1.48} maxHeight={1.18}/>
  </group>;
}

export function ClientWall() {
  return <group>
    <Panel title="OUR CLIENTS" width={2.4} height={.41} position={[0,2.99,-.39]} color="#fff2d4"/>
    <Suspense fallback={null}>
      {clients.map((client,i)=><Logo key={client.src} client={client} x={(i-1)*1.6}/>)}
    </Suspense>
  </group>;
}

export function ReceptionDesk({role,accent,wood,speech,reducedMotion}) {
  return <group position={[0,0,-2.35]}>
    <group position={[0,0,-.285]}>
      <Staff host={role} speech={speech} reducedMotion={reducedMotion}/>
    </group>
    <RoundedBox args={[1.66,1.02,.52]} radius={.06} position={[0,.51,.23]}>
      <meshStandardMaterial color={wood?"#ae7347":"#677285"}/>
    </RoundedBox>
    <Block position={[0,1.042,.23]} size={[1.71,.045,.56]} color="#ded4c3"/>
    <group position={[0,.62,.51]}><Suspense fallback={null}><CompanyMark/></Suspense></group>
    <Block position={[.49,1.077,.22]} size={[.38,.019,.24]} color="#9198a6"/>
    <Block position={[.49,1.19,.349]} rotation-x={.18} size={[.38,.239,.019]} color="#464f60"/>
    <Block position={[.49,1.19,.365]} size={[.06,.016,.014]} color={accent}/>
    <mesh position={[-.57,1.13,.18]}><cylinderGeometry args={[.065,.054,.13,20]}/><meshStandardMaterial color="#eee2d5"/></mesh>
    <mesh position={[-.57,1.215,.18]} scale={[.066,.085,.066]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#578959"/></mesh>
  </group>;
}
