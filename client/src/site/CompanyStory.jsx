import BrandAssembly from "./BrandAssembly";
import { Component, lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Search, MousePointer2, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./companyStory.css";

gsap.registerPlugin(ScrollTrigger);
const Lens = lazy(() => import("./JourneyLens"));

const stages = [
  [Search, "Discovery", "A customer searches for a service nearby. If your page never mentions their area or the words they use, they may never find you."],
  [MousePointer2, "Decision", "Your ad earns a click. The page talks about your company, but the visitor still can’t tell what’s included or how to get a price."],
  [MessageCircle, "Follow-up", "An enquiry arrives after hours. By the time someone checks the inbox and finds the right person, the customer has already heard back from a competitor."],
];

function StaticJourney(){
  return <div className="journey-still">{stages.map(([Icon,title])=><Icon key={title} size={30}/>)}</div>;
}

class LensBoundary extends Component {
  state = {failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed ? <StaticJourney/> : this.props.children;}
}

function Challenges(){
  const ref=useRef(null);
  const progress=useRef({value:0, draw:null});
  const nearby=useInView(ref,{margin:"250px 0px",once:true});
  const reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced) return;
    const ctx=gsap.context(()=>{
      const steps=gsap.utils.toArray(".journey-step",ref.current);
      const track=progress.current;
      const timeline=gsap.timeline({scrollTrigger:{
        trigger:ref.current, start:"top 74%", end:"bottom 40%", scrub:.4,
      }});
      timeline.fromTo(track,{value:0},{value:1,duration:3,ease:"none",onUpdate:()=>track.draw?.()},0);
      steps.forEach((step,i)=>{
        timeline.fromTo(step,{opacity:.65,y:8},{opacity:1,y:0,duration:.6},i);
        timeline.fromTo(step.querySelector("i"),{scaleX:0},{scaleX:1,duration:.85,ease:"none"},i);
      });
    },ref);
    return ()=>ctx.revert();
  },[reduced]);
  return <section id="challenges" className="journey" ref={ref} aria-labelledby="journey-title">
    <div className="company-layout">
      <div className="journey-figure" aria-hidden="true">
        {nearby && !reduced ? <LensBoundary><Suspense fallback={<StaticJourney/>}>
          <Lens progress={progress}/>
        </Suspense></LensBoundary> : <StaticJourney/>}
      </div>
      <div className="company-copy">
        <h2 id="journey-title">Where do potential customers lose interest?</h2>
        <ol>{stages.map(([Icon,title,copy])=><li key={title} className="journey-step">
          <i aria-hidden="true"/><h3><Icon size={15} aria-hidden="true"/>{title}</h3><p>{copy}</p>
        </li>)}</ol>
        <p>Before you spend more on ads, find the step that’s costing you enquiries.</p>
        <Link className="site-link" to="#about">How we help <ArrowDown size={14}/></Link>
      </div>
    </div>
  </section>;
}

const principles = [
  ["Vision", "People should be able to find a business they trust and reach the right person without having to ask twice."],
  ["Mission", "Help businesses turn interest into conversations by connecting design, marketing and the systems behind each enquiry."],
  ["Philosophy", "Start with the step that causes trouble. If customers leave a long form halfway through, test a shorter form before rebuilding the site."],
  ["Values", "Agree on a clear scope, show the work early and measure what happens after launch. A useful report connects clicks to conversations."],
];

function PrincipleTabs(){
  const [active, setActive] = useState(0);
  function navigate(event){
    const count = principles.length;
    const next = {ArrowLeft:(active+count-1)%count, ArrowRight:(active+1)%count,
      Home:0, End:count-1}[event.key];
    if(next === undefined) return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.children[next].focus();
  }
  return <div className="principle-tabs">
    <div role="tablist" aria-label="Company principles" onKeyDown={navigate}>
      {principles.map(([term], index) => <button key={term} type="button" role="tab"
        id={`tab-${term}`} aria-controls={`panel-${term}`} aria-selected={active===index}
        tabIndex={active===index ? 0 : -1} onClick={()=>setActive(index)}>{term}</button>)}
    </div>
    <div className="principle-panels">
      {principles.map(([term,copy], index) => <div key={term} role="tabpanel"
        id={`panel-${term}`} aria-labelledby={`tab-${term}`} aria-hidden={active!==index}>{copy}</div>)}
    </div>
  </div>;
}

export default function CompanyStory(){
  return <>
    <Challenges/>
    <section id="about" className="company-about" aria-labelledby="about-title">
      <div className="company-layout">
        <div className="company-copy">
          <h2 id="about-title">About AsKreativ Global Solutions</h2>
          <p>We’re a design, marketing and technology team based in Hyderabad. We work with businesses across education, retail, healthcare and other industries.</p>
          <p>If your ads bring visitors but few enquiries, we look at the promise in the ad, the page it opens and who answers the request. That tells us whether to change the message, simplify the website or automate a follow-up.</p>
          <PrincipleTabs/>
          <dl>{principles.map(([term,copy])=><div key={term}><dt>{term}</dt><dd>{copy}</dd></div>)}</dl>
          <div className="company-actions">
            <Link className="site-link" to="/contact">Talk to our team <ArrowUpRight size={14}/></Link>
            <Link className="site-link" to="#story">Explore services <ArrowDown size={14}/></Link>
          </div>
        </div>
        <BrandAssembly/>
      </div>
    </section>
  </>;
}
