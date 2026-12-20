import * as T from "three";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";

// Original miniature product studies. Each builder works in local model coordinates.
const navy="#132154",blue="#2248cb",orange="#ff6125",white="#fffaf0",steel="#ccd5e4",black="#0c1224",mint="#53e2b3",gold="#ffbd45";
const pi=Math.PI;
const cache=new Map();
function material(color){
  if(color.isMaterial)return color;
  if(!cache.has(color))cache.set(color,new T.MeshStandardMaterial({color,metalness:color===steel?.93:.13,roughness:color===steel?.21:.32}));
  return cache.get(color);
}
function place(parent,obj,x,y,z){
  parent.add(obj);
  obj.position.set(x,y,z);
  return obj;
}
const group=(p,x=0,y=0,z=0)=>place(p,new T.Group(),x,y,z);
const part=(p,geo,c,x,y,z)=>place(p,new T.Mesh(geo,material(c)),x,y,z);
const box=(p,c,x,y,z,w,h,d,r=.04)=>part(p,new RoundedBoxGeometry(w,h,d,3,r),c,x,y,z);
const tube=(p,c,x,y,z,r,h,b=r)=>part(p,new T.CylinderGeometry(r,b,h,64),c,x,y,z);
const ball=(p,c,x,y,z,r)=>part(p,new T.SphereGeometry(r,40,24),c,x,y,z);
const ring=(p,c,x,y,z,r,d,start=0,length=2*pi)=>{
  const o=part(p,new T.TorusGeometry(r,d,16,72,length),c,x,y,z);
  o.rotation.z=start;
  return o;
};
function print(p,x,y,z,w,h,bg,paint){
  const canvas=document.createElement("canvas");
  canvas.width=768;canvas.height=Math.round(768*h/w);
  const ctx=canvas.getContext("2d");
  ctx.scale(1.92,1.92);
  const H=400*h/w;
  const rect=(x,y,w,h,c,r=0)=>{ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()};
  const text=(str,x,y,size,c)=>{ctx.fillStyle=c;ctx.font="bold "+size+"px Arial";ctx.fillText(str,x,y)};
  rect(0,0,400,H,bg);
  paint(rect,text,H,ctx);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  return part(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}),x,y,z);
}
const ease=t=>1-(1-T.MathUtils.clamp(t,0,1))**3;
function branding(p){
  const pack=group(p,-.56,0,-.23);
  pack.rotation.y=.22;
  box(pack,blue,0,0,0,1.62,2.63,1.07,.055);
  print(pack,0,0,.537,1.58,2.58,blue,(r,t,h)=>{
    t("FIELD",24,116,110,white);t("COFFEE  /  01",32,168,29,white);
    for(let i=0;i<8;i++)r(28,220+i*44,344,22+i*3,orange,48);
    t("HOUSE BLEND",28,h-25,24,white);
  });
  const cup=group(p,.64,-.35,.69);
  cup.rotation.z=-.09;
  p.userData.pose=t=>{
    pack.rotation.y=.22-1.2*(1-ease(t));
    cup.position.x=.64+.82*(1-ease(t));
    cup.rotation.y=-1.7*(1-ease(t));
  };
  tube(cup,white,0,0,0,.67,1.74,.49);
  tube(cup,orange,0,.04,0,.646,1.04,.54);
  tube(cup,navy,0,.92,0,.73,.16);
  tube(cup,navy,0,1.04,0,.63,.15,.67);
  tube(cup,black,0,1.12,0,.55,.012);
  ring(cup,white,0,.06,.614,.29,.036);
  for(let i=-1;i<=1;i++)box(cup,white,0,.06+i*.104,.632,.35-Math.abs(i)*.09,.055,.025).rotation.z=.28;
  for(let i=0;i<4;i++){
    const swatch=group(p,-1.04,-1.16,1.05+i*.035);
    swatch.rotation.set(-1.22,0,-.45+i*.33);
    box(swatch,white,0,-.46,0,.41,1.28,.032);
    box(swatch,[blue,orange,navy,gold][i],0,-.65,.019,.36,.82,.01);
    ball(swatch,steel,0,0,.032,.046);
  }
}
function web(p){
  const lid=group(p,0,.42,-.5);lid.rotation.x=-.15;
  box(lid,steel,0,0,0,3.64,2.39,.13,.065);
  box(lid,black,0,0,.051,3.59,2.34,.07);
  print(lid,0,0,.09,3.4,2.12,white,(r,t)=>{
    r(0,0,400,25,"#d9dfec");[orange,gold,mint].forEach((c,i)=>r(11+12*i,9,7,7,c,4));
    r(84,6,236,13,"white",7);t("FIELD.",18,54,18,navy);
    t("Make time",18,112,36,navy);t("for coffee.",18,150,36,navy);
    r(20,179,109,33,blue,16);t("Shop now",39,201,15,white);
    r(228,42,155,191,orange,72);
    for(let i=0;i<7;i++)r(248,85+15*i,116,10,white,7);
  });
  box(p,steel,0,-.82,.51,3.67,.16,2.36,.075);
  box(p,black,0,-.73,.095,3.26,.025,1.18);
  for(let j=0;j<5;j++)for(let i=0;i<14;i++)box(p,"#283243",(i-6.5)*.226,-.705,-.35+j*.22,.196,.038,.177,.012);
  box(p,"#a6b4cc",0,-.731,1.12,1.25,.015,.68);
  const cursor=new T.Shape();
  [[0,0],[.15,-.94],[.35,-.7],[.58,-1.11],[.78,-1],[.55,-.59],[.91,-.56]].forEach(([x,y],i)=>i?cursor.lineTo(x,y):cursor.moveTo(x,y));
  cursor.closePath();
  const arrow=part(p,new T.ExtrudeGeometry(cursor,{depth:.14,bevelThickness:.035,bevelSize:.035}),orange,.94,.47,.58);
  p.userData.pose=t=>{
    lid.rotation.x=-.15+.98*(1-ease(t*1.65));
    arrow.scale.setScalar(ease((t-.22)*3));
    arrow.position.x=.94-1.7*Math.sin(Math.PI*ease((t-.24)/.76));
  };
}
function seo(p){
  const board=group(p,-.18,.14,-.38);
  for(let i=0;i<3;i++){
    const y=.33-i*.78;
    box(board,white,0,y,0,3.18,.68,.22,.1);
    ball(board,[mint,blue,orange][i],-1.2,y,.12,.17);
    box(board,navy,-.18,y+.065,.12,1.4,.085,.035);
    box(board,"#9bacc8",.05,y-.09,.12,1.86,.065,.03);
  }
  box(board,blue,0,1.17,0,3.46,.68,.36,.18);
  print(board,-.19,1.17,.184,2.2,.4,blue,(r,t)=>t("Local search",12,56,55,white));
  ring(board,white,1.23,1.2,.19,.124,.031);
  box(board,white,1.36,1.06,.2,.06,.17,.05).rotation.z=.72;
  const lens=group(p,.37,.03,.69);lens.rotation.z=.72;
  ring(lens,steel,0,0,0,.825,.106);
  ring(lens,orange,0,0,.093,.814,.029);
  ball(lens,new T.MeshPhysicalMaterial({color:"#addaff",transparent:true,opacity:.27,roughness:.1,metalness:.3}),0,0,0,.76).scale.z=.24;
  p.userData.pose=t=>{
    lens.position.x=.37-1.14*(1-t);
    lens.position.y=.03+.58*Math.sin(t*2*pi);
  };
  tube(lens,steel,0,-1,0,.095,.36);
  tube(lens,navy,0,-1.56,0,.153,.92);
  tube(lens,orange,0,-1.98,0,.16,.12);
}
function marketing(p){
  const horn=group(p,-.14,.22,0);horn.rotation.set(-.21,-.48,.2);
  const cone=group(horn);cone.rotation.z=-pi/2;
  tube(cone,white,0,0,0,1.1,1.93,.44);
  tube(cone,blue,0,-1.23,0,.46,.56,.41);
  tube(cone,navy,0,-1.55,0,.33,.11);
  tube(cone,orange,0,-.9,0,.5,.13);
  tube(cone,orange,0,1,0,1.16,.23);
  tube(cone,navy,0,1.119,0,1.01,.016);
  tube(cone,blue,0,1.14,0,.84,.035);
  tube(cone,white,0,1.37,0,.24,.46,.4);
  tube(cone,orange,0,1.61,0,.18,.04);
  box(horn,blue,-.94,-.89,0,.42,1.34,.46,.13).rotation.z=.22;
  box(horn,orange,-.67,-.75,0,.23,.4,.28).rotation.z=.22;
  for(let i=0;i<3;i++)box(p,white,1.64+i*.075,.1+i*.58,.16,.55,.13,.17).rotation.z=(i-1)*.44;
  const rays=p.children.slice(-3);
  p.userData.pose=t=>{
    horn.rotation.z=.2+.15*Math.sin(t*4*pi)*(1-t);
    rays.forEach((ray,i)=>ray.scale.setScalar(ease((t-i*.15)*3)));
  };
  ring(p,navy,-1.5,1.14,.12,.29,.071);
  ball(p,gold,1.27,-1.16,.32,.19);
}
function traditional(p){
  for(const x of [-1.33,1.33]){
    box(p,steel,x,-.8,-.14,.16,1.66,.21);
    box(p,navy,x,-1.57,-.14,.6,.12,.73);
    box(p,navy,x,1.55,.04,.07,.47,.08);
    box(p,navy,x,1.76,.28,.07,.07,.56);
    box(p,navy,x,1.71,.56,.48,.16,.23);
    box(p,white,x,1.62,.56,.4,.026,.18);
  }
  box(p,navy,0,.38,0,3.98,2.29,.3,.07);
  const poster=print(p,0,.38,.154,3.8,2.11,orange,(r,t,h)=>{
    for(let i=0;i<6;i++)r(230+i*23,0,17,h,navy,9);
    t("OPEN",20,88,69,white);t("LATE.",20,152,69,white);t("FIELD COFFEE    →",23,199,18,navy);
  });
  p.userData.pose=t=>{
    const amount=ease(t);
    poster.scale.y=amount;
    poster.position.y=.38+1.055*(1-amount);
    poster.material.map.repeat.y=amount;
    poster.material.map.offset.y=1-amount;
  };
  box(p,steel,0,-.8,.1,4,.1,.63);
  for(let i=0;i<4;i++)box(p,navy,-1.73,-1.05+i*.22,.4,.34,.035,.05);
  for(let x of [-1.91,-1.55])box(p,navy,x,-.82,.4,.04,.85,.04);
}
function apps(p){
  p.rotation.z=-.13;
  box(p,steel,0,0,0,1.95,3.82,.24,.12);
  box(p,black,0,0,.06,1.89,3.76,.16,.08);
  print(p,0,0,.144,1.76,3.58,white,(r,t,h)=>{
    r(0,0,400,345,blue);r(141,15,118,31,black,18);
    t("Book a court",28,120,50,white);r(31,161,338,146,mint,15);
    r(48,180,303,107,white);r(52,184,295,99,blue);r(198,180,4,107,white);r(53,231,295,4,white);
    t("Saturday",25,418,46,navy);t("Court 1    /    9:00 am",27,469,28,navy);
    for(let i=0;i<3;i++)r(28+i*120,508,103,57,i?steel:orange,29);
    r(25,h-135,350,80,blue,40);t("Book again",98,h-83,36,white);r(112,h-21,176,9,black,6);
  });
  box(p,steel,-.99,.68,0,.04,.54,.1);
  const check=group(p,.94,-.4,.47);
  p.userData.pose=t=>check.scale.setScalar(ease((t-.14)*1.8)*(1+.18*Math.sin(t*3*pi)*(1-t)));
  const disc=tube(check,orange,0,0,0,.59,.18);disc.rotation.x=pi/2;
  box(check,white,-.17,-.07,.12,.13,.39,.085).rotation.z=.76;
  box(check,white,.09,.02,.12,.13,.67,.085).rotation.z=-.69;
}
function erp(p){
  for(let i=0;i<3;i++){
    const y=-.88+i*.85;
    tube(p,navy,-.57,y-.13,-.44,1.07,.71);
    tube(p,blue,-.57,y,-.44,1.1,.57);
    tube(p,steel,-.57,y+.28,-.44,1.11,.085);
    tube(p,blue,-.57,y+.33,-.44,1.02,.035);
    for(let j=0;j<3;j++)ball(p,j===0?mint:white,-.58+j*.19,y,.66-.019*j*j,.057);
  }
  const parcel=group(p,.78,-.55,.82);parcel.rotation.y=.25;
  p.userData.pose=t=>{
    parcel.position.x=.78+.77*(1-ease(t));
    parcel.position.y=-.55+1.4*(1-ease(t));
    parcel.rotation.y=.25+.74*(1-ease(t));
  };
  box(parcel,"#e6ad6d",0,0,0,1.65,1.52,1.53);
  box(parcel,orange,0,0,0,.31,1.54,1.55,.015);
  print(parcel,-.45,.08,.77,.56,.46,white,(r,t)=>{
    t("IN STOCK",24,91,66,navy);
    for(let i=0;i<35;i++)r(25+i*10,124,i%3?3:8,151,black);
  });
  ring(p,mint,-.57,1.18,-.44,.74,.036).rotation.x=pi/2;
}
function ai(p){
  const head=group(p,0,.36,0);head.rotation.z=.09;
  p.userData.pose=t=>{
    head.rotation.y=-.75*(1-ease(t));
    head.position.y=.36+.16*Math.sin(t*2*pi);
  };
  box(head,white,0,0,0,2.88,2,1.83,.73);
  box(head,black,0,0,.58,2.57,1.59,.91,.45);
  for(const side of [-1,1]){
    box(head,mint,side*.48,.07,1.052,.2,.53,.088,.044);
    const ear=tube(head,blue,side*1.43,0,0,.54,.25);ear.rotation.z=pi/2;
    const cap=tube(head,orange,side*1.56,0,0,.35,.07);cap.rotation.z=pi/2;
  }
  ring(head,mint,0,-.13,1.054,.25,.036,pi*1.19,pi*.62);
  tube(head,steel,0,1.19,0,.046,.46);
  ball(head,orange,0,1.45,0,.17);
  for(let i=0;i<3;i++)ring(p,[blue,steel,orange][i],0,-1.02-i*.21,0,1.05-i*.21,.07).rotation.x=pi/2;
}
export const builders={branding,web,seo,marketing,traditional,apps,erp,ai};
export function releaseModels(){
  cache.forEach(m=>m.dispose());cache.clear();
}
