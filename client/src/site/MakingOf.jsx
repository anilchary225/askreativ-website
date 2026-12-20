import Workflow, {WorkflowStill} from "./Workflow";
import {useLayoutEffect,useRef} from "react";
import {useReducedMotion} from "framer-motion";
import {RotateCcw} from "lucide-react";
import {gsap} from "gsap";

import "./makingOf.css";

const phases={branding:["Sketch the mark","Choose type and colour","Review the identity"]};
const ink="#172752",blue="#2148c8",orange="#ff672d",paper="#fffdf6",mint="#75e7c3";
function Board({id}){
  const layout=["M99 196A101 101 0 1 1 301 196A101 101 0 1 1 99 196","M127 223L244 155M144 250L265 180M132 185L215 137M106 204L283 102"];
  return <svg className="draft-board" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
    <g opacity=".32">{[40,120,200,280,360].map(v=><path key={v} className="guide" pathLength="1" d={`M20 ${v}H380M${v} 22V378`}/>)}</g>
    <path className="guide" pathLength="1" d="M40 53H360M40 45V61M360 45V61M48 48L40 53L48 58M352 48L360 53L352 58" opacity=".6"/>
    {layout.map(d=><g key={d}><path className="guide" d={d} pathLength="1" transform="translate(-2 2)" opacity=".25"/><path className="sketch" d={d} pathLength="1"/></g>)}
    <g stroke="none" className="proof" fontFamily="Arial,sans-serif" fontWeight="700" fill={ink}>
      {id==="branding"&&<>
        <circle cx="200" cy="182" r="100" fill={blue}/>
        <g transform="rotate(-22 200 182)" fill={paper}>{[-1,0,1].map(i=><rect key={i} x={130+Math.abs(i)*16} y={172+i*34} width={140-Math.abs(i)*32} height="19" rx="9"/>)}</g>
        <text x="200" y="312" textAnchor="middle" fill="currentColor" fontSize="24" letterSpacing="5">FIELD</text>
        {[blue,orange,paper,mint].map((c,i)=><circle key={c} cx={149+34*i} cy="342" r="12" fill={c} stroke={ink}/>)}
      </>}
    </g>
    <g className="stylus" stroke="none"><g transform="rotate(26)"><path d="M0 0L-6 -18H6Z" fill="#c99865"/><rect x="-6" y="-82" width="12" height="65" rx="2" fill={orange}/><rect x="-6" y="-90" width="12" height="10" rx="2" fill={blue}/></g></g>
  </svg>;
}

export function DesignProof({id}){
  if(id!=="branding")return <WorkflowStill id={id}/>;
  return <div className="static-proof"><Board id={id}/></div>;
}

export default function MakingOf({id}){
  return id==="branding"?<BrandAnimation id={id}/>:<Workflow key={id} id={id}/>;
}

function BrandAnimation({id}){
  const root=useRef(null),play=useRef(null);
  const reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced)return;
    const node=root.current;
    const q=gsap.utils.selector(node);

    let observer;
    const ctx=gsap.context(()=>{
      const pen=q(".making > .draft-board .stylus")[0];
      const tl=gsap.timeline({paused:true,defaults:{ease:"none"}});
      play.current=()=>tl.restart();

      gsap.set(".making > .draft-board .proof, .making > .draft-board .stylus, .making-label:not(:first-child)",{opacity:0});
      tl.fromTo(".making > .draft-board .guide",{strokeDashoffset:1},{strokeDashoffset:0,stagger:.06,duration:.62})
        .to(pen,{opacity:1,duration:.1},.45);
      q(".making > .draft-board .sketch").forEach((line,i)=>{
        const state={n:0},length=line.getTotalLength(),start=.45+i*.95;
        tl.fromTo(line,{strokeDashoffset:1},{strokeDashoffset:0,duration:.95},start)
          .to(state,{n:length,duration:.95,onUpdate:()=>{
            const pt=line.getPointAtLength(state.n);
            pen.setAttribute("transform","translate("+pt.x+" "+pt.y+")");
          }},start);
      });
      tl.to(pen,{opacity:0,duration:.16},2.33)
        .to(".making > .draft-board .proof",{opacity:1,duration:.3},2.5)
        .fromTo(".making > .draft-board .proof > *",{opacity:0},{opacity:1,stagger:{amount:.95},duration:.27},2.5)
        .to(".making > .draft-board .sketch",{opacity:.2,duration:.35},2.5)
        .to(".making > .draft-board .guide,.making > .draft-board .sketch",{opacity:0,duration:.45},4.68);
      const labels=q(".making-label");
      [2.45,4.84].forEach((time,i)=>tl.to(labels[i],{opacity:0,duration:.12},time).to(labels[i+1],{opacity:1,duration:.18},time+.12));
      observer=new IntersectionObserver(([entry])=>{
        if(entry.isIntersecting&&entry.intersectionRatio>=.36)tl.play();
        else tl.pause();
      },{threshold:[0,.36]});
      observer.observe(node);
    },root);
    return ()=>{observer.disconnect();ctx.revert()};
  },[id,reduced]);
  return <div className="making" ref={root}>
    {reduced&&<DesignProof id={id}/>}
    {!reduced&&<><Board id={id}/><div className="making-steps">
      {phases[id].map((label,i)=><span key={label} className="making-label"><b>0{i+1}</b> {label}</span>)}
      <button type="button" aria-label="Replay service animation" onClick={()=>play.current?.()}><RotateCcw size={15}/></button>
    </div></>}
  </div>;
}
