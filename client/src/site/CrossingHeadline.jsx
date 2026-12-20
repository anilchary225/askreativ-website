import {useRef,useEffect} from "react";
import {motion, useReducedMotion, useInView, useMotionValue} from "framer-motion";
import {
  Search, ShieldCheck, MessageCircle,
  Compass, Handshake, MousePointerClick,
  Globe, Award, Mail,
  MapPin, Heart, PhoneCall,
  Telescope, LockKeyhole, Send,
  Megaphone, Star, CalendarCheck,
  Radar, Users, ClipboardList
} from "lucide-react";

const separators=[
  Search, ShieldCheck, MessageCircle,
  Compass, Handshake, MousePointerClick,
  Globe, Award, Mail,
  MapPin, Heart, PhoneCall,
  Telescope, LockKeyhole, Send,
  Megaphone, Star, CalendarCheck,
  Radar, Users, ClipboardList
];

export default function CrossingHeadline({lines}){
  const strip=useRef(null);
  const reduced=useReducedMotion();
  const visible=useInView(strip);
  const track=useRef(null);
  const x=useMotionValue(0);
  useEffect(()=>{
    if(reduced || !visible)return;
    const el=track.current;
    let width=el.getBoundingClientRect().width/2;
    const resize=new ResizeObserver(([entry])=>{width=entry.contentRect.width/2});
    resize.observe(el);
    let frame, last=performance.now(), y=window.scrollY, boost=0, speed=16;
    function pointer(e){
      if(e.pointerType==="mouse"){
        boost=Math.min(180,boost+Math.hypot(e.movementX,e.movementY)*.45);
      }
    }
    function tick(now){
      const dt=Math.min(.05,(now-last)/1000);
      last=now;
      const delta=Math.abs(window.scrollY-y);
      y=window.scrollY;
      boost=Math.min(180,boost+delta*.35);
      speed+=(16+boost-speed)*(1-Math.exp(-9*dt));
      boost*=Math.exp(-2.6*dt);
      if(width)x.set(-((-x.get()+speed*dt)%width));
      frame=requestAnimationFrame(tick);
    }
    window.addEventListener("pointermove",pointer,{passive:true});
    frame=requestAnimationFrame(tick);
    return ()=>{
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("pointermove",pointer);
    };
  },[visible,reduced,x]);
  const items=separators.map((Icon,i)=>{
    const [lead,ending]=lines[i % lines.length];
    return <span key={i}><Icon strokeWidth={2.4}/>{lead} <em>{ending}</em></span>;
  });
  return <div className="crossing-headline" ref={strip} aria-hidden="true">
    <motion.div ref={track} style={{x:reduced?0:x}}>
      {items}{items}
    </motion.div>
  </div>;
}
