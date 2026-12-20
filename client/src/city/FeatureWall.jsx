import { Block, BoxBatch } from "./Geometry";
import { Panel } from "./BuildingShell";

const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));

// The two bays beside the interactive display, mirrored across reception.
export default function FeatureWall({building:b,side,height:h}) {
  const c=b.accent;
  const light={emissive:c,emissiveIntensity:1.4};
  const finish="#d1bf99";
  function details(){
    switch(b.id){
      case "ai": return <>
        <BoxBatch color="#456478" boxes={row(10,i=>[(i-4.5)*.32,h/2,0,.025,h,.05])}/>
        {row(4,i=><mesh key={i} position={[0,2.17,.07]}>
          <torusGeometry args={[.34+i*.25,.022,8,40,Math.PI*(1.5+i*.1)]}/>
          <meshBasicMaterial color={i%2?c:"#438ba1"}/>
        </mesh>)}
      </>;
      case "branding": return <>
        {["#dd985d","#d7567d","#ecc464","#7164aa","#518295","#e9d5c8"].map((color,i)=>
          <Block key={color} position={[(i%3-1)*.89,1.97+Math.floor(i/3)*.84,.02]} size={[.82,.78,.15]} color={color}/>)}
        <Panel title={side<0?"Aa":"&"} position={[0,2.4,.11]} width={.65} height={.63} color="#ffeede"/>
      </>;
      case "erp": return <>
        <BoxBatch color="#19202d" boxes={row(12,i=>[(i%3-1)*1.04,.35+Math.floor(i/3)*.88,0,1,.82,.1])}/>
        <BoxBatch color={c} material={light} boxes={row(12,i=>[(i%3-1)*1.04-.28,.55+Math.floor(i/3)*.88,.072,.24,.029,.022])}/>
      </>;
      case "web": return <>
        <Block position={[0,2.22,0]} size={[2.87,1.55,.12]} color="#ecf1f5"/>
        <Panel title={side<0?"<html>":"</html>"} position={[0,2.1,.071]} width={2.69} height={1.1} color={c}/>
        {["#ff6158","#fdba48","#27ca75"].map((color,i)=><mesh key={color} position={[-1.19+i*.19,2.81,.07]}>
          <circleGeometry args={[.06,16]}/><meshBasicMaterial color={color}/>
        </mesh>)}
      </>;
      case "marketing": return <>
        <BoxBatch color="#353644" boxes={row(56,i=>[(i%8-3.5)*.412,.26+Math.floor(i/8)*.508,.015,.39,.474,.125,(i%2?1:-1)*.27])}/>
        <BoxBatch color={c} material={light} boxes={row(16,i=>[(i-7.5)*.18,2.32,.18,.092,.19+.74*Math.sin(i*1.82)**2,.042])}/>
      </>;
      case "seo": return <>
        {["#3c7b43","#629450","#89ad63"].map((color,j)=><BoxBatch key={color} color={color} boxes={row(48,i=>[(i%12-5.5)*.27,1.62+Math.floor(i/12)*.43+j*.144,.02,.27,.15,.13,Math.sin(i+j)*.24])}/>)}
      </>;
      case "apps": return <>
        {row(3,i=><group key={i} position={[(i-1)*.99,2.27,0]}>
          <Block size={[.89,1.52,.093]} color="#211d2f"/>
          <Panel title={["01","02","03"][i]} width={.79} height={1.39} position={[0,0,.05]} artwork="app" color={i%2?c:"#6467bc"}/>
        </group>)}
      </>;
      case "traditional": return <>
        <BoxBatch color="#cb8764" boxes={row(80,i=>[(i%5-2)*.62+(Math.floor(i/5)%2-.5)*.31,.107+Math.floor(i/5)*.222,0,.586,.196,.053])}/>
        <Panel title={side<0?"CMYK":"PRESS"} position={[0,2.22,.06]} width={2.14} height={1.22} color="#ffdbbc" artwork="poster"/>
      </>;
      default: return <BoxBatch color={finish} boxes={row(19,i=>[(i-9)*.18,h/2,0,.075,h,.126])}/>;
    }
  }
  return <group position={[side*3.95,0,-5.41]}>{details()}</group>;
}
