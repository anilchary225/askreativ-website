import CourtScene from "./CourtScene";
import Results from "./Results";
import {AnimatePresence,motion,useIsPresent,useReducedMotion} from "framer-motion";
import {GraduationCap,Store,Stethoscope,Wrench,Hotel} from "lucide-react";
import {useLayoutEffect,useRef,useState} from "react";
import {Link,useLocation} from "react-router-dom";
import {ArrowDown,ArrowUp,ArrowUpRight,Check,Link2,Mail,Phone,Plus,Search,X} from "lucide-react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {pages,services} from "./catalog";
import {handoffs,industries,questions,steps} from "./journeyData";
import ProjectBrief from "./ProjectBrief";
import DigitFireCanvas from "./DigitFireCanvas";
import GradientMotionBg from "./GradientMotionBg";
import WeldSparks from "./WeldSparks";
import {CookieSettingsButton} from "./CookieConsent";
import "./journeyEnd.css";

const byId=Object.fromEntries(services.map(s=>[s.id,s]));
const sections=[["story","Services"],["connections","How services connect"],["process","Process"],["work","Booking demo"],["industries","Industries"],["trust","Project scope"],["faq","FAQ"],["enquiry","Enquiry"]];
export function JourneyLinks(){
  return sections.map(([id,label])=><Link key={id} to={"/#"+id}>{label}</Link>);
}

const numberReveal={
  hidden:{opacity:0,y:14,clipPath:"inset(100% 0 0 0)"},
  visible:{opacity:.28,y:0,clipPath:"inset(0 0 25% 0)",transition:{duration:.75,delay:.12}}
};

function Connections(){
  const [active,setActive]=useState("web");
  const [input,output,next,action]=handoffs[active];
  const reduced=useReducedMotion();
  return <section className="chapter" id="connections">
    <div className="chapter-grid">
      <div><h2>What happens after someone clicks?</h2>
        <p>A click can lead to a booking, a quote or a follow-up. Select a service to see what the next team receives.</p>
        <div className="choices" role="group" aria-label="Starting service">
          {services.map(s=><button key={s.id} aria-pressed={active===s.id} onClick={()=>setActive(s.id)}>{s.name}</button>)}
        </div>
      </div>
      <div aria-live="polite"><motion.ol key={active} className="route-line route-pipeline"
        initial={reduced?"visible":"hidden"} whileInView="visible" viewport={{once:true,amount:.2}}
        variants={{hidden:{},visible:{transition:{staggerChildren:.12}}}}
        >
        <motion.li variants={{hidden:{opacity:0,y:12},visible:{opacity:1,y:0,transition:{duration:.5}}}} className="route-step">
          <span className="route-badge">Trigger</span><motion.span className="route-number" aria-hidden="true" variants={numberReveal}>01</motion.span>
          <h3>Starting point</h3>
          <p>{input}</p>
        </motion.li>
        <motion.li variants={{hidden:{opacity:0,y:12},visible:{opacity:1,y:0,transition:{duration:.5}}}} className="route-step is-active">
          <span className="route-badge">Active team</span><motion.span className="route-number" aria-hidden="true" variants={numberReveal}>02</motion.span>
          <h3>{byId[active].name}</h3>
          <p>{output}</p>
        </motion.li>
        <motion.li variants={{hidden:{opacity:0,y:12},visible:{opacity:1,y:0,transition:{duration:.5}}}} className="route-step is-handoff">
          <span className="route-badge">Next team handoff</span><motion.span className="route-number" aria-hidden="true" variants={numberReveal}>03</motion.span>
          <h3>{byId[next].name}</h3>
          <p>{action}</p>
          <div className="route-actions">
            <Link className="route-cta" to={byId[next].path}>Explore {byId[next].name} <ArrowUpRight size={15}/></Link>
            <button type="button" className="route-trace" onClick={()=>setActive(next)}>Trace from {byId[next].name} →</button>
          </div>
        </motion.li>
      </motion.ol></div>
    </div>
  </section>;
}

const cardPalettes = [
  ["#223d96", "#3b82f6", "#6366f1"],
  ["#f25e23", "#fb923c", "#e11d48"],
  ["#0f766e", "#14b8a6", "#2563eb"],
  ["#6d28d9", "#a855f7", "#ec4899"],
  ["#b45309", "#f59e0b", "#ea580c"],
  ["#1d4ed8", "#06b6d4", "#3b82f6"],
  ["#be123c", "#f43f5e", "#f97316"],
  ["#15803d", "#22c55e", "#0d9488"],
  ["#4338ca", "#6366f1", "#8b5cf6"],
  ["#c2410c", "#fb923c", "#eab308"],
];

function Process(){
  const root=useRef(null);
  const sparks=useRef(null);
  useLayoutEffect(()=>{
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      for(const heading of root.current.parentElement.querySelectorAll(".chapter h2")){
        gsap.fromTo(heading,{"--draw":0},{"--draw":1,ease:"none",
          scrollTrigger:{trigger:heading,start:"top 96%",end:"top 72%",scrub:true}});
      }
    });
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const node=root.current;
      const list=node.querySelector("ol");
      let previous=0;
      gsap.fromTo(node.querySelector(".progress-ink"),{scaleY:0},{scaleY:1,ease:"none",
        onUpdate:function(){
          const progress=this.progress();
          const distance=(progress-previous)*list.clientHeight;
          list.style.setProperty("--spark-y",`${progress*100}%`);
          if(Math.abs(distance)>.15)sparks.current?.emit(distance);
          previous=progress;
        },scrollTrigger:{trigger:list,start:"top center",end:"bottom center",scrub:true}});
    });
    let refreshFrame=0;
    let lastWidth=-1,lastHeight=-1;
    const observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect;
      if(width===lastWidth&&height===lastHeight)return;
      lastWidth=width;lastHeight=height;
      cancelAnimationFrame(refreshFrame);
      refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh());
    });
    observer.observe(root.current.parentElement);
    return ()=>{cancelAnimationFrame(refreshFrame);observer.disconnect();media.revert()};
  },[]);
  return <section className="chapter" id="process" ref={root}>
    <div className="chapter-grid">
      <div className="process-intro"><h2>When do you get to see the work?</h2>
        <p>You review the brief, prototype and working preview before launch. After launch, you can compare results and choose what to improve.</p>
        <Link to="#work">Try a sample booking <ArrowDown size={14}/></Link>
      </div>
      <ol>
        <span aria-hidden="true" className="progress-ink"/>
        <WeldSparks ref={sparks}/>
        {steps.map(([name,q,body,result],i)=><li key={name} style={{"--step":i}}>
          <GradientMotionBg colors={cardPalettes[i % cardPalettes.length]}/>
          <small>{String(i+1).padStart(2,"0")} / {name}</small>
          <h3>{q}</h3><p>{body}</p><strong><Check size={14}/> {result}</strong>
        </li>)}
      </ol>
    </div>
  </section>;
}

function Demo(){
  const [time,setTime]=useState("");
  const [sent,setSent]=useState(false);
  return <section className="chapter" id="work"><div className="chapter-grid">
    <div><small>Interactive demo · Fictional booking</small>
      <h2>How does an online booking work?</h2>
      <p>A customer wants a court on Saturday. A receptionist needs to know which slot to hold. Try the booking flow to see both sides.</p>
      <p>For a real venue, we’d check how often customers finish booking and how many requests need a call to resolve.</p>
      <Link to={byId.apps.path}>Explore app development <ArrowUpRight size={14}/></Link>
    </div>
    <div className="court-demo">
      <CourtScene time={time}/>
      <h3>{sent?"Confirmed · "+time:"Saturday · Court 1"}</h3>
      <div className="choices" role="group" aria-label="Sample booking time">{["9:00 am","2:00 pm","6:00 pm"].map(t=><button key={t} disabled={sent} aria-pressed={time===t} onClick={()=>setTime(t)}>{t}</button>)}</div>
      <p aria-live="polite">{sent?"Reception sees Court 1 reserved for "+time+". The customer receives a confirmation and the slot closes.":time?"You selected "+time+". The court is still available to others.":"Choose a time to try the demo. No real reservation will be made."}</p>
      <button className="chapter-action" disabled={!time} onClick={()=>{if(sent)setTime("");setSent(!sent)}}>{sent?"Reset demo":"Confirm sample booking"}</button>
    </div>
  </div></section>;
}

const industryIcons=[GraduationCap,Store,Stethoscope,Wrench,Hotel];
function IndustryCard({index,direction,onSwipe,onNext,reduced}){
  const present=useIsPresent();
  const [name,issue,solution,ids]=industries[index];
  const Icon=industryIcons[index];
  const variants={
    enter:dir=>reduced?{opacity:0}:{x:dir*80,rotate:dir*4,opacity:0},
    center:{x:0,rotate:0,opacity:1},
    exit:dir=>reduced?{opacity:0}:{x:-dir*100,rotate:-dir*5,opacity:0},
  };
  return <motion.div className="industry-example" custom={direction} variants={variants}
    aria-hidden={!present} inert={!present ? true : undefined}
    drag={reduced||!present?false:"x"} dragConstraints={{left:0,right:0}} dragElastic={.35}
    onDragEnd={(_,info)=>{if(Math.abs(info.offset.x)>45)onSwipe(-Math.sign(info.offset.x))}}
    initial="enter" animate="center" exit="exit"
    transition={reduced?{duration:.12}:{type:"spring",stiffness:260,damping:28}}>
    <Icon size={42} strokeWidth={1.6}/><small>{name} · Example</small><h3>{issue}</h3><p>{solution}</p>
    {ids.map(id=><Link key={id} to={byId[id].path}>{byId[id].name}<ArrowUpRight size={14}/></Link>)}
    <button className="next-industry" onClick={onNext}>Next example →</button>
  </motion.div>;
}
function Industries(){
  const reduced=useReducedMotion();
  const [index,setIndex]=useState(0);
  const [direction,setDirection]=useState(1);
  const select=(next,dir)=>{if(next===index)return;setDirection(dir);setIndex(next)};
  const step=dir=>select((index+industries.length+dir)%industries.length,dir);
  return <section className="chapter" id="industries"><div className="chapter-grid">
    <div><h2>Where do your customers get stuck?</h2><p>Customers often need a clear answer about availability, location or price before they act. Choose an industry to see an example.</p>
      <div className="choices" role="group" aria-label="Industry">{industries.map(([label],i)=><button key={label} aria-pressed={index===i} onClick={()=>select(i,i>index?1:-1)}>{label}</button>)}</div>
    </div>
    <div aria-live="polite" className="industry-stack">
      <AnimatePresence initial={false} custom={direction}>
        <IndustryCard key={index} index={index} direction={direction} onSwipe={step} onNext={()=>step(1)} reduced={reduced}/>
      </AnimatePresence>
    </div>
  </div></section>;
}

function Trust(){
  return <section className="chapter" id="trust"><div className="chapter-grid">
    <div><h2>How will we know the work helped?</h2><p>Start with a business decision. If a page gets more visits but the team receives fewer suitable requests, we need to understand why before spending more on traffic.</p></div><Results/>
    <div><small>Illustrative project · Enquiry page redesign</small>
      <details open><summary>What’s in scope?<Plus/></summary><p>One service page, a shorter form, a confirmation message and a tested handover to the sales inbox. A new CRM or a paid campaign would need separate approval.</p></details>
      <details><summary>Who approves the work?<Plus/></summary><p>You confirm the offer and how to qualify a lead. We share a working preview. Your sales contact tests the inbox before you approve launch.</p></details>
      <details><summary>What would a report show?<Plus/></summary><p>Compare visits, completed forms, suitable enquiries and booked calls over equal periods. Note any changes to ad spend or seasonality. If submissions rise but bookings fall, check the response time and lead quality together.</p></details>
    </div>
  </div></section>;
}

function FAQ(){
  const [query,setQuery]=useState("");
  const [searchOpen,setSearchOpen]=useState(false);
  const searchRef=useRef(null);
  useLayoutEffect(()=>{if(searchOpen)searchRef.current?.focus({preventScroll:true})},[searchOpen]);
  const matches=questions.map(([group,items])=>[group,items.filter(([,q,a])=>
    [group,q,a].join(" ").toLowerCase().includes(query.trim().toLowerCase()))]).filter(([,items])=>items.length);
  const {hash}=useLocation();
  useLayoutEffect(()=>{
    if(hash.startsWith("#faq-")){
      const item=document.getElementById(hash.slice(1));
      if(item?.tagName==="DETAILS")item.open=true;
    }
  },[hash]);
  return <section className="chapter" id="faq"><div className="chapter-grid">
    <div className="process-intro"><h2>What should you know before starting a project?</h2><p>Start with your goal, the work you need and how you will judge the results.</p>
      <div className={"faq-search "+(searchOpen?"is-open":"")}>
        <button type="button" aria-label={searchOpen?"Close search":"Open search"} aria-expanded={searchOpen}
          onClick={()=>{setSearchOpen(!searchOpen);if(searchOpen)setQuery("")}}>
          {searchOpen?<X size={19}/>:<Search size={19}/>}
        </button>
        {searchOpen&&<input ref={searchRef} type="search" aria-label="Search questions" placeholder="Search questions"
          value={query} onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>{if(e.key==="Escape"){setSearchOpen(false);setQuery("")}}}/>}
      </div><p>Have a question about your own project?</p><Link to="#enquiry">Talk to our team <ArrowDown size={14}/></Link></div>
    <div>{!matches.length&&<p role="status">No matches. <button onClick={()=>setQuery("")}>Show all questions</button></p>}{matches.map(([group,items])=><div className="faq-group" key={group}><h3>{group}</h3>
      {items.map(([id,q,a])=><details key={id} id={"faq-"+id}><summary>{q}<Plus/></summary><p>{a}</p><Link to={"#faq-"+id}><Link2 size={14}/>Link to this answer</Link></details>)}
    </div>)}</div>
  </div></section>;
}

export function CompactFooter(){
  return <footer className="journey-footer journey-end">
    <DigitFireCanvas/>
    <div className="footer-main"><div><img src="/askreativ-logo.webp" width="882" height="152" alt="ASKreativ Global Solutions"/><p>Hyderabad, India</p>
      <a href="mailto:helloaskreativ@gmail.com"><Mail size={16} aria-hidden="true"/> helloaskreativ@gmail.com</a>
      <a href="tel:+919666976611"><Phone size={16} aria-hidden="true"/> +91 96669 76611</a>
    </div>
    <nav aria-label="Company pages"><h3>Company</h3>{pages.map(p=><Link key={p.path} to={p.path}>{p.name}</Link>)}</nav>
    <nav aria-label="Service pages"><h3>Services</h3>{services.map(s=><Link key={s.id} to={s.path}>{s.name}</Link>)}</nav>
    <div className="footer-project-cta">
      <h3>Have a project in mind?</h3>
      <p>Tell us what you want to improve.</p>
      <Link to="/#enquiry">Start an enquiry <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </div></div>
    <div><small>© {new Date().getFullYear()} ASKreativ Global Solutions</small><CookieSettingsButton/><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:"smooth"});}}>Back to top <ArrowUp size={14}/></a></div>
  </footer>;
}

export default function JourneyEnd(){
  return <div className="journey-end"><Connections/><Process/><Demo/><Industries/>
    <Trust/><FAQ/><ProjectBrief/><CompactFooter/></div>;
}
