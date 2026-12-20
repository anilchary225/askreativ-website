import {useState} from "react";
import {motion} from "framer-motion";

export default function Results(){
  const [visits,changeVisits]=useState(2000);
  const [rate,changeRate]=useState(4);
  return <div className="comparison">
    <h3>How many enquiries could you get?</h3>
    <p>Try sample rates against a 2% baseline. These figures are illustrative.</p>
    <div className="columns" aria-live="polite">
      {[2,rate].map((value,i)=><div key={i}>
        <strong>{Math.round(visits*value/100)}</strong>
        <motion.div initial={false} animate={{height:value*7}} transition={{type:"spring",stiffness:210,damping:22}}/>
        <span>{i?"Your scenario":"Baseline"} · {value}%</span>
      </div>)}
    </div>
    <label>Monthly visitors <b>{visits.toLocaleString("en-IN")}</b>
      <input type="range" min="100" max="10000" step="100" value={visits} onChange={e=>changeVisits(+e.target.value)}/>
    </label>
    <label>Enquiry rate <b>{rate}%</b>
      <input type="range" min="1" max="10" value={rate} onChange={e=>changeRate(+e.target.value)}/>
    </label>
  </div>
}
