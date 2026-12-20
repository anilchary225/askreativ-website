import {useLayoutEffect, useRef, useState} from "react";
import {ArrowUpRight,ArrowLeft,Copy,MessageSquare} from "lucide-react";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {Link} from "react-router-dom";
import {services} from "./catalog";
import {site} from "./seo.config";

const goals=[
  ["I’m not sure yet",""],["Build a brand","branding"],["Improve my website","web"],
  ["Get more enquiries","marketing"],["Build an app","apps"],["Manage operations","erp"],["Automate follow-up","ai"]
];

export default function ProjectBrief({defaultService=""}){
  const reduced=useReducedMotion();
  const [step,setStep]=useState(0);
  const [data,setData]=useState({Name:"",Business:"",Method:"Email",Email:"",Phone:"",Service:defaultService,Challenge:"",Budget:"",Timing:""});
  const [status,setStatus]=useState("");
  const [opening,setOpening]=useState(false);
  const [consent,setConsent]=useState(false);
  const answerRef=useRef(null);
  const previousStep=useRef(step);
  useLayoutEffect(()=>{
    if(previousStep.current!==step){
      answerRef.current?.focus({preventScroll:true});
      previousStep.current=step;
    }
  },[step]);
  const update=(key,value)=>{setConsent(false);setData(d=>({...d,[key]:value}));};
  const serviceName=services.find(s=>s.id===data.Service)?.name || "Unsure";
  const questions=[
    ["What should we call you?","Name","text",true],
    ["What’s your business name?","Business","text",false],
    ["How should we reply?","Method","select",true],
    ["Where can we reach you?",data.Method,data.Method==="Email"?"email":"tel",true],
    ["Which service interests you?","Service","service",false],
    ["What’s getting in the way?","Challenge","textarea",true],
    ["What budget are you considering?","Budget","text",false],
    ["When would you like to start?","Timing","text",false]
  ];
  const current=questions[step];
  const review=step===questions.length;
  const lines=[["Name",data.Name],["Business",data.Business],["Reply by",data.Method],[data.Method,data[data.Method]],["Service",serviceName],["Challenge",data.Challenge],["Budget",data.Budget],["Timing",data.Timing]].filter(([,v])=>v.trim());
  const draft=lines.map(([k,v])=>k+" — "+v.trim()).join("\n");
  const whatsapp="https://wa.me/"+site.whatsapp.replace(/\D/g,"")+"?"+new URLSearchParams({text:"Hi ASKreativ, here is my project enquiry.\n\n"+draft+"\n\nI agree to ASKreativ using these details to respond to my enquiry."});
  function next(e){
    e.preventDefault();
    if(current?.[3]&&!data[current[1]].trim())return;
    if(current?.[2]==="tel" && (data.Phone.replace(/\D/g,"").length<7 || !/^[+]?[- ()0-9]+$/.test(data.Phone))){
      e.currentTarget.querySelector("input").setCustomValidity("Enter a valid phone number.");
      e.currentTarget.reportValidity();return;
    }
    setStep(s=>Math.min(questions.length,s+1));
  }
  async function copy(){
    try{await navigator.clipboard.writeText(draft);setStatus("Brief copied.");}
    catch{setStatus("Select the brief to copy it.");}
  }
  function openWhatsApp(){
    setOpening(true);
    setStatus("WhatsApp should open with your brief. Review and send it there to complete your enquiry.");
    window.setTimeout(()=>setOpening(false),1800);
  }
  return <section id="enquiry" className="chapter">
    <div className="contact-gradient-bars" aria-hidden="true">
      {Array.from({length:16},(_,i)=><i key={i} style={{"--bar-index":i}}/>)}
    </div>
    <div className="chapter-grid">
      <div>
        <h2>What would you like to change?</h2>
        <p>Choose a goal to start your project conversation.</p>
        <p>We use the details you choose to send to respond to your enquiry. <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy policy</Link></p>
        <div className="choices" role="group" aria-label="Project goal">
          {goals.map(([goal,id])=><button type="button" key={goal} aria-pressed={data.Service===id} onClick={()=>{update("Service",id);setStatus("")}}>{goal}</button>)}
        </div>
        <p>Prefer to talk? <a href="tel:+919666976611">+91 96669 76611</a></p>
      </div>
      <div className="brief-chat">
        <div className="chat-progress" aria-label={"Step "+(step+1)+" of "+(questions.length+1)}>
          <MessageSquare size={17}/> <span>Project enquiry</span><small>{step+1} / {questions.length+1}</small>
        </div>
        <div className="chat-track"><motion.div animate={{width:(step+1)/(questions.length+1)*100+"%"}} transition={{duration:reduced?0:.3}}/></div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} className="chat-step"
            initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}}
            exit={reduced?undefined:{opacity:0,y:-8}} transition={{duration:.2}}>
            {review ? <>
              <p className="chat-bubble">Here’s your project brief. Ready to send it?</p>
              <table className="chat-review">
                <caption className="sr-only">Project enquiry details</caption>
                <tbody>{lines.map(([k,v])=><tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
              </table>
              <label className="brief-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>
                <span>I agree to ASKreativ using these details to respond to my enquiry. <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy policy</Link></span>
              </label>
              <div className="chat-actions">
                <button type="button" onClick={()=>{setConsent(false);setStatus("");setStep(0);}}><ArrowLeft size={16}/> Edit</button>
                {consent ? <a className="chapter-action send-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={openWhatsApp}>
                  <motion.span animate={opening&&!reduced?{x:24,y:-12,opacity:0}:{x:0,y:0,opacity:1}} transition={{duration:.5}}>
                    <img src="/whatsapp-logo.svg" width="20" height="20" alt=""/>
                  </motion.span> Open WhatsApp
                </a> : <button className="chapter-action" type="button" disabled>Open WhatsApp</button>}
                <button type="button" onClick={copy}><Copy size={15}/> Copy</button>
              </div>
              <p className="chat-status" role="status">{status}</p>
            </> : <form onSubmit={next}>
              <p className="chat-bubble">{current[0]}</p>
              <label className="chat-answer">
                <span className="sr-only">{current[0]}</span>
                {current[2]==="select" || current[2]==="service" ?
                  <select ref={answerRef} value={data[current[1]]} onChange={e=>update(current[1],e.target.value)}>
                    {current[2]==="select"?<><option>Email</option><option>Phone</option></>:
                      <><option value="">I’m not sure yet</option>{services.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</>}
                  </select>
                : current[2]==="textarea" ?
                  <textarea ref={answerRef} required value={data[current[1]]} maxLength={650} rows={3} onChange={e=>update(current[1],e.target.value)}/>
                : <input ref={answerRef} type={current[2]} required={current[3]} maxLength={120}
                    value={data[current[1]]} onChange={e=>{e.target.setCustomValidity("");update(current[1],e.target.value)}}/>}
              </label>
              <div className="chat-actions">
                {step>0&&<button type="button" onClick={()=>setStep(s=>s-1)}><ArrowLeft size={16}/> Back</button>}
                {!current[3]&&<button type="button" onClick={()=>setStep(s=>s+1)}>Skip</button>}
                <button className="chapter-action" type="submit">{step===questions.length-1?"Review":"Continue"} <ArrowUpRight size={16}/></button>
              </div>
            </form>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </section>;
}
