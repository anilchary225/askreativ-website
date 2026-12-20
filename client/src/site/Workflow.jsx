import {useEffect,useRef,useState} from "react";
import {useInView,useReducedMotion} from "framer-motion";
import {Pause,Play,RotateCcw} from "lucide-react";
import "./workflow.css";

const stages={
  web:["UI/UX Designer · Build the layout","Test the booking prototype","Develop the responsive site"],
  seo:["Compare search terms","Edit the page title and description","Preview the local search listing"],
  marketing:["Choose audience and goal","Compare two ad creatives","Track enquiries through to bookings"],
  traditional:["Check visibility at the location","Check the print proof","Install the outdoor campaign"],
  apps:["Build the booking screen","Test a time slot on the device","Check the booking confirmation"],
  erp:["Receive a sales order","Reserve the last item","Sync stock and billing"],
  ai:["Receive a customer question","Check approved answers","Send the exception to a person"]
};
const dark="#111b36",blue="#234bc8",orange="#ff682b",light="#edf2ff",green="#95f2c9";
function Box({x,y,w,h,c="white",r=9,children}){
  return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={r} fill={c}/>{children}</g>;
}
function Txt({x,y,c=dark,s=16,children}){return <text x={x} y={y} fill={c} fontSize={s} fontWeight="600">{children}</text>}
function Cursor({x,y}){return <g transform={`translate(${x} ${y})`}><path className="wf-cursor" d="M0 0L7 36L15 26L26 41L34 35L22 21L37 19Z" fill={orange} stroke="white" strokeWidth="2"/></g>}
function Frame({title,children}){
  return <Box x={6} y={23} w={388} h={280} r={16} c={dark}>
    {[orange,"#ffd066",green].map((c,i)=><circle key={c} cx={20+i*14} cy={21} r="4" fill={c}/>)}
    <Txt x={71} y={27} c="white">{title}</Txt>{children}
  </Box>
}
function Court({x,y,w,h}){
  return <Box x={x} y={y} w={w} h={h} c={blue}>
    <g stroke={green} fill="none" strokeWidth="2"><rect x="9" y="9" width={w-18} height={h-18}/><path d={`M9 ${h/2}H${w-9}M${w/2} 9V${h-9}`}/></g>
    <circle cx={w*.71} cy={h*.34} r="7" fill={orange}/>
  </Box>
}
function Web({step}){
  if(step===2)return <Frame title="Developer   /   Responsive preview">
    <g className="wf-code">
      <Txt x={25} y={101} c={green}>.booking &#123;</Txt>
      <Txt x={48} y={131} c="white">display: grid;</Txt>
      <Txt x={48} y={161} c="white">gap: 16px;</Txt>
      <Txt x={25} y={191} c={green}>&#125;</Txt>
      <Txt x={25} y={231} c="white">@media (max-width: 600px)</Txt>
    </g>
    <g className="wf-build">
    <Box x={10} y={48} w={257} h={217}><Txt x={15} y={33} s={22}>Book a court</Txt>
      <Court x={15} y={47} w={226} h={102}/><Box x={15} y={164} w={143} h={38} c={blue}><Txt x={13} y={25} c="white">Choose time</Txt></Box>
    </Box>
    <g className="wf-device"><Box x={246} y={72} w={132} h={232} r={18} c="#414b67"><Box x={5} y={6} w={122} h={220} r={14}>
      <Txt x={9} y={35}>Book a court</Txt><Court x={9} y={52} w={104} h={81}/><Box x={9} y={155} w={104} h={40} c={blue}><Txt x={8} y={25} s={14} c="white">Choose time</Txt></Box>
    </Box></Box></g></g>
  </Frame>;
  return <Frame title={step?"Prototype   /   Booking flow":"UI design   /   Components"}>
    <Box x={9} y={43} w={370} h={227} c={light}/>
    {!step?<><Box x={9} y={43} w={108} h={227} c="#293758">
      {["Frame","Heading","Image","Button"].map((s,i)=><Txt key={s} x={14} y={38+i*36} c={i===3?green:"white"}>{s}</Txt>)}
      {[blue,orange,green].map((c,i)=><Box key={c} x={14+i*28} y={178} w={20} h={20} c={c} r={5}/>)}
    </Box><Box x={138} y={56} w={223} h={201}>
      <Txt x={16} y={35} s={21}>Book a court</Txt><Court x={16} y={50} w={191} h={83}/>
      <g className="wf-drag"><Box x={16} y={149} w={142} h={37} c={blue}><Txt x={14} y={24} c="white">Choose time</Txt></Box><Cursor x={139} y={171}/></g>
    </Box></>:<>
      <Box x={25} y={64} w={141} h={182}><Txt x={11} y={30}>Book a court</Txt><Court x={11} y={44} w={119} h={66}/><Box x={11} y={127} w={119} h={36} c={blue}><Txt x={8} y={23} c="white">Choose time</Txt></Box></Box>
      <Cursor x={132} y={212}/>
      <g className="wf-response"><Txt x={175} y={165} s={28}>→</Txt>
        <Box x={222} y={64} w={141} h={182}><Txt x={12} y={31}>Saturday</Txt>
          {["9:00 am","2:00 pm","6:00 pm"].map((t,i)=><Box key={t} x={12} y={47+i*42} w={117} h={35} c={i===0?green:light}><Txt x={12} y={23}>{t}</Txt></Box>)}
        </Box></g>
    </>}
  </Frame>;
}
function Search({step}){
  return <Frame title={["Search queries   /   Sample","Page editor   /   SEO","Search preview"][step]}>
    <Box x={10} y={44} w={368} h={226}>
      {!step?["repair shop near me","weekend repairs","phone screen repair"].map((q,i)=><g key={q}>
        <Txt x={18} y={34+i*70}>{q}</Txt><Box x={18} y={46+i*70} w={310-i*80} h={12} c={i?blue:orange} r={6}><g/></Box>
      </g>):step===1?<><Txt x={15} y={33}>Title</Txt><Box x={14} y={44} w={340} h={48} c={light}><Txt x={12} y={31}>Phone repairs in Hyderabad</Txt></Box>
        <Txt x={15} y={126}>Description</Txt><g className="wf-response"><Box x={14} y={139} w={340} h={69} c={light}><Txt x={12} y={28}>Check opening hours, directions</Txt><Txt x={12} y={51}>and weekend repair slots.</Txt></Box></g></>:<>
        <Box x={14} y={16} w={340} h={48} c={light} r={24}><Txt x={18} y={30}>repair shop near me</Txt></Box>
        <g className="wf-arrive"><Txt x={18} y={108} c={blue} s={21}>Phone repairs in Hyderabad</Txt><Txt x={18} y={142}>Check opening hours, directions</Txt><Txt x={18} y={166}>and weekend repair slots.</Txt><Txt x={18} y={202} c={blue}>Call   ·   Directions   ·   Book</Txt></g>
      </>}
    </Box>{step===0&&<Cursor x={259} y={99}/>}
  </Frame>
}
function Ads({step}){
  return <Frame title={["Campaign settings","Creative test   /   A + B","Campaign report   /   Sample"][step]}>
    {step===1?["TRY A CLASS","JOIN US"].map((s,i)=><g key={s} className={i?"wf-response":"wf-arrive"}><Box x={12+i*187} y={45} w={177} h={220} c={i?orange:blue}><circle cx="90" cy="68" r="46" fill={i?dark:orange}/><Txt x={16} y={140} s={20} c="white">{s}</Txt><Box x={14} y={160} w={149} h={43}><Txt x={33} y={28}>Book now</Txt></Box></Box></g>):
      (step?[["Enquiries","12"],["Suitable leads","8"],["Bookings","3"]]:[["Goal","Bookings"],["Location","Hyderabad"],["Audience","Local athletes"]]).map(([a,b],i)=>
        <g key={a} className="wf-arrive" style={{animationDelay:i*.34+"s"}}><Box x={12} y={48+74*i} w={364} h={62} c={i===2?green:"white"}><Txt x={15} y={36}>{a}</Txt><Txt x={208} y={36} c={blue}>{b}</Txt></Box></g>)}
  </Frame>
}
function Outdoor({step}){
  return <>
    <Box x={12} y={16} w={376} h={292} c={step===1?light:"#c8e0f8"}/>
    {step!==1&&<>{[98,64,115,88,141,92,116].map((h,i)=><rect key={i} x={12+i*54} y={246-h} width={52} height={h} fill="#94aac8"/>)}
      <rect x="12" y="244" width="376" height="54" fill={dark}/><path d="M18 272H382" stroke="white" strokeDasharray="25 18" strokeWidth="3"/>
      <rect x="188" y="172" width="24" height="73" fill="#394562"/></>}
    <Box x={44} y={48} w={312} h={153} c={dark} r={3}>
      {step===0?<><Txt x={40} y={65} c="white" s={23}>Roadside placement</Txt><Txt x={95} y={104} c={green}>12 m × 6 m</Txt></>:
        <g className="wf-arrive"><rect x="6" y="6" width="300" height="141" fill={orange}/><circle cx="235" cy="76" r="56" fill={blue}/><Txt x={25} y={67} s={48} c="white">OPEN</Txt><Txt x={25} y={121} s={48} c="white">LATE.</Txt></g>}
    </Box>
    {step===1?<>{["cyan","magenta","yellow","black"].map((c,i)=><rect key={c} x={44+i*24} y="235" width="24" height="25" fill={c}/>)}<Txt x={166} y={254}>CMYK · Print proof</Txt></>:
      <g className="wf-car"><rect x="45" y="251" width="73" height="25" rx="9" fill={orange}/><rect x="60" y="238" width="40" height="20" rx="8" fill={orange}/>{[61,103].map(x=><circle key={x} cx={x} cy={276} r="8" fill={light}/>)}</g>}
  </>
}
function AppDemo({step}){
  return <><Box x={90} y={4} w={220} h={315} c={dark} r={25}><Box x={8} y={9} w={204} h={297} r={19}>
    <Txt x={17} y={38} s={20}>{step===2?"Booking details":"Book a court"}</Txt>
    <Court x={16} y={55} w={172} h={92}/><Txt x={16} y={179}>Saturday · Court 1</Txt>
    {step===2?<g className="wf-arrive"><Box x={14} y={199} w={176} h={68} c={green}><Txt x={12} y={28}>✓ Confirmed</Txt><Txt x={12} y={51}>9:00 am</Txt></Box></g>:<>
      <Box x={15} y={194} w={82} h={34} c={step?green:light}><Txt x={12} y={23}>9 am</Txt></Box><Txt x={123} y={217}>2 pm</Txt>
      <g className={step?"":"wf-arrive"}><Box x={15} y={237} w={175} h={42} c={blue}><Txt x={50} y={27} c="white">Confirm</Txt></Box></g>
      {step===1&&<circle className="wf-tap" cx="119" cy="262" r="16" fill={orange}/>}</>}
  </Box></Box>{!step&&<Box x={10} y={198} w={166} h={49} c={blue}><Txt x={12} y={31} c="white">TimePicker.tsx</Txt></Box>}</>
}
function Orders({step}){
  return <Frame title="Inventory   /   Order #1042"><Box x={11} y={45} w={366} h={221}>
    <Txt x={20} y={37} s={20}>Coffee beans · 1 kg</Txt><Txt x={20} y={70}>Order quantity</Txt><Txt x={294} y={70}>1</Txt>
    <Box x={17} y={88} w={332} h={49} c={light}><Txt x={13} y={31}>Available stock</Txt><Txt x={267} y={32} s={21} c={blue}>{step?"0":"1"}</Txt></Box>
    <g className="wf-arrive"><Box x={17} y={157} w={332} h={45} c={step?green:"#ffe0bb"}><Txt x={15} y={29}>{["New order · Awaiting allocation","1 reserved · Warehouse notified","Invoice ready · Stock synced"][step]}</Txt></Box></g>
  </Box></Frame>
}
function Assistant({step}){
  return <Frame title="Inbox   /   Custom pricing">
    <Box x={69} y={47} w={299} h={51} c={blue}><Txt x={14} y={32} c="white">Can I get a group discount?</Txt></Box>
    {step===0?<g className="wf-arrive"><Txt x={22} y={146} c={green}>●  New message</Txt></g>:<>
      <Box x={18} y={116} w={326} h={57} c={light}><Txt x={14} y={35}>Price list · No group rate found</Txt></Box>
      {step===1?<Txt x={20} y={219} c={green}>Human approval required</Txt>:<g className="wf-response"><Box x={18} y={189} w={350} h={76} c={green}><Txt x={16} y={31}>Assigned to Sales</Txt><Txt x={16} y={56}>Question and chat attached</Txt></Box></g>}
    </>}
  </Frame>
}
const screens={web:Web,seo:Search,marketing:Ads,traditional:Outdoor,apps:AppDemo,erp:Orders,ai:Assistant};
export function WorkflowStill({id,step=2}){
  const Screen=screens[id];
  return <svg className="wf-screen" viewBox="0 0 400 326" aria-hidden="true" fontFamily="Arial,sans-serif"><Screen key={step} step={step}/></svg>
}

export default function Workflow({id}){
  const reduced=useReducedMotion(),root=useRef(null);
  const visible=useInView(root,{amount:.45});
  const [step,setStep]=useState(0),[playing,setPlaying]=useState(!reduced);
  const labels=stages[id];
  useEffect(()=>{
    if(!playing||!visible||reduced)return;
    const timer=setTimeout(()=>step<2?setStep(step+1):setPlaying(false),3000);
    return ()=>clearTimeout(timer);
  },[playing,visible,reduced,step]);
  return <div ref={root} className="making workflow" data-playing={playing&&visible&&!reduced}>
    <WorkflowStill id={id} step={step}/>
    <div className="wf-controls">
      {labels.map((label,i)=><button key={label} type="button" aria-label={label} aria-pressed={step===i} onClick={()=>{setPlaying(false);setStep(i)}}>{i+1}</button>)}
      {!reduced&&<button type="button" aria-label={playing?"Pause example":step===2?"Replay example":"Play example"} onClick={()=>{if(!playing&&step===2)setStep(0);setPlaying(!playing)}}>
        {playing?<Pause/>:step===2?<RotateCcw/>:<Play/>}
      </button>}
    </div>
    <div className="wf-description">{labels[step]}</div>
  </div>;
}
