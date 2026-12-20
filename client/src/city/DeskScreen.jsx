import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

export default function DeskScreen({person,accent,laptop}) {
  const texture=useMemo(()=>{
    const canvas=document.createElement("canvas");
    canvas.width=384; canvas.height=216;
    const ctx=canvas.getContext("2d");
    function fill(x,y,w,h,color) {ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
    fill(0,0,384,216,"#162441");
    fill(0,0,384,21,"#e5ecf4");
    for(const [i,color] of ["#ea7d60","#efb749","#67b689"].entries())fill(10+i*13,8,7,7,color);
    fill(0,21,65,195,"#25375a");
    for(let i=0;i<8;i++)fill(11,40+i*19,42,6,i===person?accent:"#788ca3");
    if(person%2){
      for(let i=0;i<11;i++){
        const x=85+(i%4)*17;
        fill(x,39+i*15,50+i%3*11,7,accent);
        fill(x+83,39+i*15,61+(i*41)%89,7,i%3?"#9cbbcd":"#e9cf9a");
      }
    }else{
      for(let i=0;i<3;i++)fill(84+i*96,37,87,39,i===0?accent:"#415779");
      for(let i=0;i<11;i++){
        const h=25+(i*37+person*8)%76;
        fill(86+i*26,193-h,18,h,i%2?accent:"#629cca");
      }
    }
    const map=new CanvasTexture(canvas);
    map.colorSpace=SRGBColorSpace;
    return map;
  },[person,accent]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return <mesh rotation-y={Math.PI} position-z={laptop?-.011:-.025}>
    <planeGeometry args={laptop?[.47,.282]:[.612,.348]}/>
    <meshBasicMaterial map={texture}/>
  </mesh>;
}
