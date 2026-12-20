import ServiceObject,{treatments} from "./ServiceObjects";
import { Link } from "react-router-dom";
import { services } from "../site/catalog";
import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowDownRight, ArrowDown } from "lucide-react";
import { useReducedMotion } from "framer-motion";

import "./story.css";

const serviceOrder = [
  "branding",
  "web",
  "seo",
  "marketing",
  "traditional",
  "apps",
  "erp",
  "ai"
];

export function GhostTitle({text,delay=0}){
  const line=useRef(null);
  useEffect(()=>{
    const el=line.current;
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){ el.classList.add("written"); observer.disconnect(); }
    });
    observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  let n=0;
  return <span className="ghost-line" ref={line}><span className="sr-only">{text}</span>
    {text.split(" ").map((word,i)=><span key={i} aria-hidden="true">{i>0?" ":""}<span className="ghost-word">{[...word].map(letter=>
      <i key={n} style={{"--delay":delay+n++*.036+"s"}}>{letter}</i>)}</span></span>)}
  </span>;
}

const byId = Object.fromEntries(services.map(service=>[service.id,service]));

function ServiceIndex(){
  const rail=useRef(null);
  const reduced=useReducedMotion();
  const drag=useRef(null);
  const [edges,setEdges]=useState([true,false]);
  const gallery=useRef(null);
  const travel=useRef(0);
  useLayoutEffect(()=>{
    const el=rail.current, section=gallery.current;
    const sync=()=>{
      if(!travel.current)return;
      const offset=-section.getBoundingClientRect().top;
      el.scrollLeft=Math.max(0,Math.min(offset,travel.current));
    };
    const measure=()=>{
      const pinned=getComputedStyle(el).overflowX==="hidden";
      travel.current=pinned?el.scrollWidth-el.clientWidth:0;
      section.style.setProperty("--travel",travel.current+"px");
      sync();
      positionArt();
      setEdges([el.scrollLeft<2,el.scrollLeft+el.clientWidth>=el.scrollWidth-2]);
    };
    const observer=new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(el.firstElementChild);
    measure();
    window.addEventListener("resize",measure);
    window.addEventListener("scroll",sync,{passive:true});
    return ()=>{
      observer.disconnect();
      window.removeEventListener("resize",measure);
      window.removeEventListener("scroll",sync);
    };
  },[reduced]);
  function move(left,instant=false){
    const behavior=instant||reduced?"instant":"smooth";
    if(travel.current){
      const start=window.scrollY+gallery.current.getBoundingClientRect().top;
      window.scrollTo({top:start+Math.min(travel.current,Math.max(0,left)),behavior});
    }else rail.current.scrollTo({left,behavior});
  }
  function advance(direction){
    const el=rail.current;
    move(el.scrollLeft+direction*(el.children[1].offsetLeft-el.children[0].offsetLeft));
  }
  function onDrag(e){
    const start=drag.current;
    if(!start||!e.buttons)return;
    const dx=e.clientX-start.x;
    if(!start.moved&&Math.abs(dx)<6)return;
    start.moved=true;
    e.currentTarget.setPointerCapture(e.pointerId);
    move(start.left-dx,true);
  }
  function positionArt(){
    const el=rail.current;
    if(!el||reduced)return;
    for(const card of el.children){
      const offset=(el.scrollLeft+el.clientWidth/2-card.offsetLeft-card.offsetWidth/2)/el.clientWidth;
      card.style.setProperty("--card-scale",1-Math.min(1,Math.abs(offset)*2)*.06);
      card.style.setProperty("--parallax",Math.max(-1,Math.min(1,offset))*15+"%");
    }
  }
  return <section ref={gallery} className="service-gallery" aria-labelledby="service-index-title">
    <div className="gallery-pin">
      <div className="gallery-head">
        <h2 id="service-index-title"><GhostTitle text="What would you like to improve?"/></h2>
        <div>{[ArrowLeft,ArrowRight].map((Icon,i)=><button key={i} type="button" aria-label={i?"Next services":"Previous services"}
          disabled={edges[i]} onClick={()=>advance(i?1:-1)}><Icon/></button>)}</div>
      </div>
      <nav aria-label="Services by business goal" className="gallery-rail" ref={rail}
        onDragStart={e=>e.preventDefault()}
        onPointerDown={e=>{drag.current=e.pointerType==="mouse"?{x:e.clientX,left:e.currentTarget.scrollLeft}:null}}
        onPointerMove={onDrag}
        onPointerCancel={()=>{drag.current=null}}
        onClickCapture={e=>{if(drag.current?.moved&&e.detail)e.preventDefault();drag.current=null}}
        onScroll={({currentTarget:el})=>{positionArt();const a=el.scrollLeft<2,b=el.scrollLeft+el.clientWidth>=el.scrollWidth-2;
          if(a!==edges[0]||b!==edges[1])setEdges([a,b])}}>
        {serviceOrder.map(id=>{
          const [light,tone,goal]=treatments[id];
          const service=byId[id];
          return <Link key={id} to={service.path} style={{"--light":light,"--tone":tone}}
            onFocus={({currentTarget:el})=>{if(el.matches(":focus-visible"))move(el.offsetLeft-rail.current.firstChild.offsetLeft)}}>
              <div className="gallery-poster">
                <div>{service.name}<ArrowDownRight/></div>
                <div className="gallery-sample"><ServiceObject id={id}/></div>
                <strong>{goal}</strong>
              </div>
          </Link>
        })}
      </nav>
      <div className="gallery-foot"><Link to="#connections">How our services connect <ArrowDown size={16}/></Link>
        <Link to="/contact">Unsure where to start? Talk to us</Link></div>
    </div>
  </section>;
}

export default function ServiceStory(){
  return <div className="story" id="story" tabIndex={-1}>
    <ServiceIndex/>
  </div>;
}
