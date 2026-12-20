import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { Block } from "./Geometry";

function dashboard(b,index) {
  const canvas=document.createElement("canvas");
  canvas.width=1200; canvas.height=424;
  const ctx=canvas.getContext("2d");
  const accent=b.accent;
  const box=(x,y,w,h,color,r=0)=>{
    ctx.fillStyle=color;
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fill();
  };
  const text=(str,x,y,size,color="#f5f7ff",width=560)=>{
    ctx.fillStyle=color; ctx.font="600 "+size+"px 'Oswald Variable', sans-serif"; ctx.fillText(str,x,y,width);
  };
  const line=(points,color=accent,width=7)=>{
    ctx.strokeStyle=color; ctx.lineWidth=width;
    ctx.beginPath(); points.forEach(([x,y])=>ctx.lineTo(x,y)); ctx.stroke();
  };
  const colors=[accent,"#eadfbe","#659cdf","#d97988"];
  const dark="#111c30";
  box(0,0,1200,424,dark);
  text("ASKREATIVE   /   "+b.name.toUpperCase(),48,76,25,accent);
  text(b.services[index].title,48,205,64);
  text("Tap for next topic   →",48,285,30,"#becada");
  for(let i=0;i<3;i++)box(48+i*63,350,51,8,i===index?accent:"#435477",4);
  ctx.translate(650,46);
  const demo=colors[index];
  switch(b.id){
    case "ai":
    case "erp":
      if(b.id==="ai"){
        for(const y of [62,163,264])line([[77,163],[174,163],[174,y],[339,y],[423,163]],"#537487");
        for(const [x,y] of [[77,163],[423,163],[249,62],[249,163],[249,264]]){
          box(x-29,y-29,58,58,demo,29); box(x-11,y-11,22,22,dark,11);
        }
      }else{
        ["CRM","Sales","Stock","HR"].forEach((word,i)=>{
          const x=i%2*242,y=Math.floor(i/2)*152+15;
          box(x,y,222,132,i===index?demo:"#344467",14);
          text(word,x+23,y+78,43,i===index?dark:"#f8fafb");
        });
      }
      break;
    case "branding":
    case "traditional":
      for(let i=0;i<3;i++){
        const x=i*164;
        box(x,10,150,302,colors[(i+index)%4],5);
        text(["Aa","&","B"][i],x+17,155,104,dark,116);
        box(x+15,262,95,7,dark); box(x+15,278,61,5,dark);
      }
      break;
    case "web":
    case "apps":
      for(let i=0;i<(b.id==="apps"?3:1);i++){
        const x=i*164, w=b.id==="apps"?144:467;
        box(x,12,w,306,"#ecf4fb",16);
        box(x+13,31,w-26,20,"#c3d1db",7);
        box(x+13,66,w-26,119,colors[(i+index)%4],7);
        box(x+13,205,w*.63,14,dark,6);
        box(x+13,233,w*.52,10,"#97a3b6",5);
        box(x+13,263,w*.41,31,demo,8);
      }
      break;
    case "hq":
      for(let i=0;i<9;i++){
        const x=i%3*161,y=Math.floor(i/3)*108;
        box(x,y,145,93,"#243a51",9);
        box(x+50,y+26,45,42,i===4?accent:colors[(index+i)%4],6);
      }
      break;
    default:
      for(let i=0;i<7;i++){
        const h=42+22*i+((index+i)%3)*34;
        box(i*69,290-h,49,h,i===index+3?demo:"#465d77",6);
      }
      line([[0,204],[120,144-index*25],[190,157],[302,60+index*20],[463,18]],demo);
      text("ILLUSTRATIVE DATA",0,330,19,"#b8c5da");
  }
  const map=new CanvasTexture(canvas);
  map.colorSpace=SRGBColorSpace;
  return map;
}

export default function OfficeDisplay({building,topic,onTopic}) {
  const index=topic??0;
  const texture=useMemo(()=>dashboard(building,index),[building,index]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return <group position={[0,2.12,-5.36]}>
    <Block size={[4.14,1.53,.11]} color="#171e26"/>
    <mesh position-z={.062} onClick={e=>{
      e.stopPropagation();
      if(e.delta<5) onTopic((index+1)%building.services.length);
    }}>
      <planeGeometry args={[4.02,1.42]}/>
      <meshBasicMaterial map={texture}/>
    </mesh>
  </group>;
}
