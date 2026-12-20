import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Minus, Plus } from "lucide-react";
import { receptionist, guides, clients } from "./officeGuide";
import { greeting, introductions, prompts } from "./conversation";

const answers = {
  example: "Show me an example",
  together: "How do teams collaborate?",
  start: "How do I start?"
};

function useNarration(queue, speechClock, setSpeaking, player) {
  const [enabled, enable] = useState(!!player);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!enabled || !queue) return;
    setError(false);
    const clips = queue.split(" ");
    const audio = player ?? new Audio();
    let active = true;
    function finish() {
      speechClock.current = null;
      setSpeaking(false);
    }
    function next() {
      if (!active) return;
      const clip = clips.shift();
      if (!clip) return finish();
      audio.src = "/narration/" + clip + ".mp3";
      speechClock.current = { audio, clip };
      audio.play().catch(() => {
        if (!active) return;
        enable(false);
        setError(true);
      });
    }
    audio.onplaying = () => setSpeaking(true);
    audio.onended = next;
    next();
    return () => {
      active = false;
      audio.onplaying = audio.onended = null;
      audio.pause();
      finish();
    };
  }, [queue, enabled, setSpeaking, speechClock, player]);
  return { enabled, error, toggle: () => enable(!enabled) };
}

export default function Reception({player,openOffice,building:b,topic,setTopic,view,turn,speechClock,setSpeaking}) {
  const [small,collapse]=useState(false);
  const [question,ask]=useState(null);
  const [welcome,setWelcome]=useState(()=>player && greeting(new Date().getHours()));
  const panel=useRef(null);
  const host=receptionist(b.id);
  const title={front:b.name,services:"What’s included",teams:"Our Clients",door:"Office entrance"}[view];
  const step=question ?? (topic==null ? "intro" : "detail");
  const choices=step==="start" ? [] : Object.keys(answers).filter(key=>key!==step);
  let message, followUp, queue;
  if(view==="teams" || view==="door"){
    message=view==="teams" ? clients.map(c=>c.name).join(" · ") : "Drag to explore or return to reception.";
    queue=host+"-"+view;
  } else if(view==="services"){
    message=b.services[topic??0].detail;
    queue=b.id+"-service"+(topic??0);
  } else if(step==="intro"){
    const intro=introductions[b.id];
    const split=intro.lastIndexOf(". ")+1;
    message=intro.slice(0,split);
    followUp=intro.slice(split).trim();
    queue=(welcome ? host+"-"+welcome+" "+host+"-help " : "")+b.id+"-intro";
  } else {
    message=question ? guides[b.id][question] : b.services[topic].detail;
    followUp=prompts[step];
    queue=b.id+"-"+(question ?? "service"+topic)+" "+host+"-"+step;
  }
  const voice=useNarration(small ? "" : queue,speechClock,setSpeaking,player);
  useEffect(()=>{
    if(view!=="front" || topic!=null) setWelcome(null);
    ask(null);
    collapse(false);
  },[view,topic]);
  useEffect(()=>{ panel.current.scrollTop=0; },[queue]);
  const label=voice.enabled ? "Mute receptionist" : "Listen to receptionist";
  return <>
    <div className="look-hint">Drag to look around · 360°</div>
    <section ref={panel} className="city-details" aria-label={title} style={{"--accent":b.accent}}>
      <div className="guide-title">
        <h2>{title}</h2>
        <button title={label} aria-label={label} aria-pressed={voice.enabled} onClick={()=>{collapse(false);voice.toggle();}}>{voice.enabled?<VolumeX size={17}/>:<Volume2 size={17}/>}</button>
        <button aria-label={small?"Show details":"Hide details"} onClick={()=>collapse(!small)}>{small?<Plus size={17}/>:<Minus size={17}/>}</button>
      </div>
      {voice.error && <p role="status">Audio unavailable. Tap the speaker to retry.</p>}
      {!small && <>
        <p aria-live="polite" aria-atomic="true">{message}{followUp && <span className="guide-question">{followUp}</span>}</p>
        {(view==="services" || (view==="front" && step==="intro")) && <div>{b.services.map((item,i)=>
          <button key={item.title} aria-pressed={(topic??(view==="services"?0:null))===i} onClick={()=>setTopic(i)}>{item.title}</button>)}</div>}
        {view==="front" && step!=="intro" && <div>
          {choices.map(key=><button key={key} onClick={()=>ask(key)}>{answers[key]}</button>)}
          {step==="start" && <button onClick={openOffice}>Visit the workspace</button>}
          <button onClick={()=>{setWelcome(null);ask(null);setTopic(null);}}>Another topic</button>
        </div>}
        <div className="guide-nav">
          {view!=="services" && <button onClick={()=>turn("services")}><ChevronLeft size={15}/> Services</button>}
          {view!=="front" && <button onClick={()=>turn("front")}>Reception</button>}
          {(view!=="front" || step!=="start") && <button onClick={openOffice}>Workspace</button>}
          {view!=="teams" && <button onClick={()=>turn("teams")}>Our Clients <ChevronRight size={15}/></button>}
        </div>
      </>}
    </section>
  </>;
}
