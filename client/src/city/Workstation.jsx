import DeskScreen from "./DeskScreen";
import Staff from "./Staff";
import { RoundedBox } from "@react-three/drei";
import { Block, BoxBatch } from "./Geometry";

export function Workstation({laptop,x,z,angle,person,accent,reducedMotion,wood,seat,finish,divider}) {
  const pull=seat ? (angle===Math.PI/2 ? [.54*(2*seat.index-1),0,0] : [0,0,-.42]) : [0,0,0];
  return <group position={[x,0,z]} rotation-y={angle}>
    {!seat && <Staff person={person} reducedMotion={reducedMotion}/>}
    <group position={pull}>
    <RoundedBox args={[.51,.085,.48]} radius={.04} position={[0,.424,0]}><meshStandardMaterial color={seat?accent:"#222938"}/></RoundedBox>
    <RoundedBox args={[.49,.61,.09]} radius={.04} position={[0,.755,-.184]} rotation-x={-.12}><meshStandardMaterial color="#303745"/></RoundedBox>
    <BoxBatch color="#293342" boxes={[-1,1].flatMap(s=>[[.267*s,.585,0,.032,.24,.05],[.267*s,.71,0,.06,.035,.31]])}/>
    <Block position={[0,.21,0]} size={[.065,.42,.065]} color="#6e757c"/>
    <BoxBatch color="#262e3c" boxes={[-1,1].map(s=>[0,.044,0,.59,.052,.068,s*.785])}/>
    {[-1,1].flatMap(s=>[-1,1].map(t=><mesh key={s+":"+t} position={[s*.198,.041,t*.198]}><sphereGeometry args={[.043,10,8]}/><meshStandardMaterial color="#141c25"/></mesh>))}
    </group>
    <BoxBatch color="#262e3c" boxes={[-1,1].map(s=>[.594*s,.35,.654,.052,.7,.59])}/>
    <Block position={[0,.743,.642]} size={[1.38,.066,.725]} color={finish ?? (wood?"#b88964":"#c3c8c9")}/>
    {finish && <>
      <Block position={[.43,.365,.66]} size={[.265,.625,.565]} color="#e6e6e3"/>
      <BoxBatch color="#65717b" boxes={[.24,.44,.64].map(y=>[.43,y,.373,.125,.018,.015])}/>
      {divider && <Block position={[0,1.023,1.002]} size={[1.36,.49,.022]} color={divider}/>}
    </>}
    <Block position={[0,.79,.466]} size={[.443,.025,.148]} color="#303e4b"/>
    <BoxBatch color="#617184" boxes={Array.from({length:36},(_,i)=>[(i%12-5.5)*.034,.804,.423+Math.floor(i/12)*.04,.029,.007,.031])}/>
    <mesh position={[.306,.799,.44]} scale={[.036,.024,.058]}><sphereGeometry args={[1,12,8]}/><meshStandardMaterial color="#29303f"/></mesh>
    <Block position={[-.523,1.008,.79]} size={[.019,.452,.019]} color="#9b9b9b"/>
    <mesh position={[-.523,1.24,.79]}><cylinderGeometry args={[.052,.115,.132,18]}/><meshStandardMaterial color={accent}/></mesh>
    <Block position={[-.523,1.17,.79]} size={[.115,.012,.115]}><meshBasicMaterial color="#fff0cb"/></Block>
    {laptop ? <group>
      <Block position={[0,.783,.508]} size={[.49,.014,.32]} color="#939caa"/>
      <group position={[0,.939,.698]} rotation-x={.22}>
        <Block size={[.49,.31,.016]} color="#646e7a"/>
        <DeskScreen laptop accent={accent} person={person}/>
        <Block position-z={.01} size={[.065,.018,.006]} color="#f6efde"/>
      </group>
    </group> : <>
    <Block position={[0,.941,.856]} size={[.052,.334,.055]} color="#343b46"/>
    <RoundedBox args={[.647,.382,.044]} radius={.018} position={[0,1.135,.85]}>
      <meshStandardMaterial color="#172338" metalness={.4}/>
    </RoundedBox>
    <group position={[0,1.135,.85]}><DeskScreen accent={accent} person={person}/></group>
    <Block position={[0,1.135,.874]} size={[.12,.022,.005]}><meshBasicMaterial color={accent}/></Block>
    </>}
    <mesh position={[.45,.842,.72]}><cylinderGeometry args={[.05,.043,.135,20]}/><meshStandardMaterial color={accent}/></mesh>
    <mesh rotation-x={-Math.PI/2} position={[0,.006,.42]}><circleGeometry args={[.85,32]}/><meshBasicMaterial transparent opacity={.16} color="#101522"/></mesh>
  </group>;
}
