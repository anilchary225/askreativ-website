import { SiteHeader } from "../site/Theme";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown, Map, MapPin } from "lucide-react";
import { cityDirectory } from "./buildings/catalog";
import "./home.css";

// Match the street grid, starting at the north-west corner.
const grid=[1,2,3,4,0,5,6,7,8];
const clock=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:true});

function LocalTime(){
  const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{
    const timer=setInterval(()=>setNow(new Date()),10000);
    return ()=>clearInterval(timer);
  },[]);
  return <div className="home-time"><MapPin size={17}/> Hyderabad, India <time>{clock.format(now)}</time></div>;
}

export default function Home({index,preview,open,visit,ready,unavailable}){
  const b=cityDirectory[index];
  const step=amount=>preview((index+amount+cityDirectory.length)%cityDirectory.length);
  return <div className="home-tour" data-fallback={unavailable}>
    <SiteHeader/>
    <div className="home-copy">
      <h1>Your business deserves to be found, trusted and <span className="home-title-accent">chosen.</span></h1>
      <p>We help people find your business, understand what you offer and get in touch. Then we give your team the tools to follow up.</p>
      <div className="home-actions">
        <Link className="home-contact" to="#enquiry">Start a conversation <ArrowUpRight/></Link>
        <Link to="/#story">Explore services <ArrowDown/></Link>
      </div>
    </div>
    <footer>
      <LocalTime/>
      <div className="home-preview">
        {unavailable ? <p role="status">The 3D city needs WebGL. You can still explore every service below.</p> :
          <button className="open-map" disabled={!ready} onClick={open}><Map/>{ready?"Explore city map":"Loading city…"}</button>}
      <div className="tour-picker">
        <div className="tour-grid" role="group" aria-label="Preview a building">
          {grid.map(i=><button key={i} title={cityDirectory[i].name} aria-label={cityDirectory[i].name}
            aria-pressed={index===i} onClick={()=>preview(i)}/>)}
        </div>
        <div className="tour-name" aria-live="polite">
          <button onClick={()=>visit(b)} disabled={!ready} aria-label={"Visit "+b.name}>{b.name} <ArrowUpRight size={17}/></button>
          <p>{b.description}</p>
        </div>
        <button className="tour-circle" aria-label="Previous building" onClick={()=>step(-1)}><ArrowLeft size={19}/></button>
        <button className="tour-circle" aria-label="Next building" onClick={()=>step(1)}><ArrowRight size={19}/></button>
      </div>
      </div>
    </footer>
  </div>;
}
