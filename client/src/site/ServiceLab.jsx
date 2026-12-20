import {useRef,useState} from "react";
import {useInView} from "framer-motion";
import {Search, Check, Plus, Minus, ArrowRight, RotateCcw} from "lucide-react";
import {treatments} from "../city/ServiceObjects";
import "./lab.css";

function Options({items,current,choose}){
  return <div className="lab-options">{items.map((item,i)=>
    <button type="button" key={item} aria-pressed={current===i} onClick={()=>choose(i)}>{item}</button>)}</div>
}

function Identity(){
  const [i,set]=useState(0);
  return <>
    <div className={'identity identity-'+i}>Field<span>COFFEE HOUSE</span></div>
    <Options items={["Classic","Bold","Minimal"]} current={i} choose={set}/>
  </>
}

function Appointment(){
  const [stage,set]=useState(0);
  const [date,select]=useState(0);
  return <>
    <div className="lab-window"><span>● ● ●　 /appointments</span>
      <b>{["Weekend consultation","Choose a day","Request ready"][stage]}</b>
      {stage===1&&<Options items={["Saturday","Sunday"]} current={date} choose={select}/>}
      {stage===2&&<span>{date?"Sunday":"Saturday"} · Consultation<br/>The team will confirm the time.</span>}
    </div>
    <button onClick={()=>set((stage+1)%3)}>{["Find a time","Review request","Start over"][stage]} <ArrowRight/></button>
  </>
}

function LocalSearch(){
  const [local,set]=useState(1);
  return <>
    <div className="lab-search"><Search/> Phone repair in Madhapur</div>
    <div className="lab-result"><span>example.com / repair</span>
      <b>{local?"Phone repair in Madhapur":"Welcome to Fix Studio"}</b>
      {local?"Screen repairs and battery replacements. Open Mon–Sat, 10 am to 7 pm in Madhapur.":"Discover our range of services. Contact us to learn more."}
    </div>
    <Options items={["Generic page","Local page"]} current={local} choose={set}/>
  </>
}

function Campaign(){
  const [quality,set]=useState(0);
  const counts=quality?[6,12]:[30,18];
  return <>
    <div>Same spend · ₹3,600 per ad</div>
    {counts.map((n,i)=><div key={i} className="lab-bar">
      <span>Ad {i?"B":"A"}　{n} {quality?"qualified":"total"}</span>
      <i style={{width:n/30*100+"%"}}/>
    </div>)}
    <div>₹{3600/Math.max(...counts)} per {quality?"qualified ":""}enquiry with Ad {quality?"B":"A"}</div>
    <Options items={["All enquiries","Qualified only"]} current={quality} choose={set}/>
  </>
}

function Print(){
  const [flyer,set]=useState(0);
  return <>
    <div className={'print-sample '+(flyer?"flyer":"")}><b>Now open<br/>in Jubilee Hills.</b>
      <span>{flyer?"Show this flyer for a tasting · HILLS":"Field Coffee　→　200 m"}</span>
    </div>
    <Options items={["Roadside sign","Flyer"]} current={flyer} choose={set}/>
  </>
}

function Booking(){
  const [time,set]=useState(0),[booked,book]=useState(false);
  const slots=["9 am","2 pm","6 pm"];
  return <>
    <div className="lab-ticket"><span>Saturday　/　{slots[time]}</span>
      <b>{booked?"Booking confirmed":"Book again"}</b>
      Court 1 · 60 minutes · ₹450
    </div>
    {!booked&&<Options items={slots} current={time} choose={set}/>}
    <button onClick={()=>book(!booked)}>{booked?"Reset demo":"Confirm sample booking"} {booked?<RotateCcw/>:<Check/>}</button>
  </>
}

function Stock(){
  const [reserved,set]=useState(false);
  return <>
    <div className="stock-row"><span>In stock<b>1</b></span><span>Reserved<b>{+reserved}</b></span><span>Available<b>{reserved?0:1}</b></span></div>
    <div role="status">{reserved?"Order A holds the item. Order B goes on the waitlist.":"Both sales desks see one item available."}</div>
    <button onClick={()=>set(!reserved)}>{reserved?<Minus/>:<Plus/>}{reserved?"Release item":"Reserve for order A"}</button>
  </>
}

function Assistant(){
  const [i,set]=useState(0);
  return <>
    <div className="lab-chat">{i?"Can I get a custom quote?":"When are you open?"}</div>
    <div key={i} className="lab-answer" role="status">{i?"What do you need and when? With your permission, I can pass those details to the team for a quote.":"Our sample shop opens Monday to Saturday, 10 am to 7 pm."}</div>
    <Options items={["Opening hours","Custom price"]} current={i} choose={set}/>
  </>
}

const labs={
  branding:["Compare type styles",Identity],web:["Test the booking flow",Appointment],
  seo:["Preview a search result",LocalSearch],marketing:["Compare campaign results",Campaign],
  traditional:["Adapt the message",Print],apps:["Try a repeat booking",Booking],
  erp:["Reserve the last item",Stock],ai:["Ask the assistant",Assistant]
};

export default function ServiceLab({id}){
  const [title,Demo]=labs[id], [light,tone]=treatments[id];
  const ref=useRef(null), visible=useInView(ref);
  return <div className="service-lab" style={{"--light":light,"--tone":tone}}>
    <svg ref={ref} className="lab-threads" data-visible={visible} viewBox="0 0 600 500" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({length:32},(_,i)=><path key={i} fill="none" stroke="currentColor"
        d={`M-120 ${60+i*11} C180 ${680-i*12} 370 ${-220+i*7} 750 ${240+i*12}`}
/>)}
    </svg>
    <div className="lab-content"><header><span>Interactive sample</span><strong>{title}</strong></header><Demo/></div>
  </div>
}
