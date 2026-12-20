import { useEffect, useState } from "react";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { createDrive, gates } from "./drive";
import "./drive.css";

const keyboard={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};
function Control({direction,Icon,drive,label}) {
  const release=()=>drive.keys.delete(direction);
  return <button aria-label={label} onPointerDown={e=>{
    e.currentTarget.setPointerCapture(e.pointerId);
    drive.keys.add(direction);
  }} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
    onContextMenu={e=>e.preventDefault()}><Icon/></button>;
}

export default function DriveHUD({drive,exit,sound}) {
  const [,refresh]=useState(0);
  useEffect(()=>{
    const handle=e=>{
      if(!keyboard[e.code]) return;
      e.preventDefault();
      if(e.type==="keydown") drive.keys.add(keyboard[e.code]);
      else drive.keys.delete(keyboard[e.code]);
    };
    const clear=()=>drive.keys.clear();
    window.addEventListener("keydown",handle);
    window.addEventListener("keyup",handle);
    window.addEventListener("blur",clear);
    const id=setInterval(()=>refresh(n=>n+1),80);
    return ()=>{
      clearInterval(id);
      window.removeEventListener("keydown",handle);
      window.removeEventListener("keyup",handle);
      window.removeEventListener("blur",clear);
    };
  },[drive]);
  const {visited,speed,x,z,yaw}=drive;
  const nearby = gates.reduce((closest,gate)=>{
    const distance = Math.hypot(x-gate.x,z-gate.z);
    return distance < closest.distance ? {distance, name:gate.name} : closest;
  }, {distance:38});
  const complete=visited.size===gates.length;
  return <div className="drive-ui">
    <div className="drive-bar">
      <button onClick={exit}><X size={18}/> Exit drive</button>
      <button title={complete?"Play again":"Return to start"} aria-label={complete?"Play again":"Return to start"}
        onClick={()=>Object.assign(drive,createDrive(),complete?{}:{visited})}><RotateCcw size={18}/></button>
      <button aria-label={sound.enabled?"Mute sound":"Enable sound"} onClick={sound.toggle}>
        {sound.enabled?<Volume2 size={18}/>:<VolumeX size={18}/>}
      </button>
    </div>
    <div className="drive-map">
      <svg viewBox="-225 -225 450 450" aria-label="City map with remaining checkpoints">
        {[-195,-65,65,195].map(n=><path key={n} d={`M-205 ${n}h410 M${n} -205v410`} stroke="#637589" strokeWidth="20"/>)}
        {gates.map(g=><circle key={g.name} cx={g.x} cy={g.z} r="13" fill={visited.has(g)?"#172336":g.accent}/>)}
        <path transform={`translate(${x} ${z}) rotate(${180-yaw*180/Math.PI})`} d="M0 -27 L19 19 L0 12 L-19 19Z" stroke="#051432" strokeWidth="4" fill="white"/>
      </svg>
      <span>{visited.size} / 9 stops</span>
    </div>
    <div className="drive-notice" role="status">{complete?"City tour complete":drive.notice>0?drive.last:nearby.name?nearby.name+" · "+Math.round(nearby.distance)+" m":visited.size===0?"Drive through the glowing rings":""}</div>
    <div className="drive-speed"><b>{speed<0?"R ":""}{Math.round(Math.abs(speed)*3.6)}</b> km/h
      <small>WASD or arrow keys</small></div>
    <div className="drive-pad steer">
      <Control drive={drive} direction="left" Icon={ArrowLeft} label="Steer left"/>
      <Control drive={drive} direction="right" Icon={ArrowRight} label="Steer right"/>
    </div>
    <div className="drive-pad pedals">
      <Control drive={drive} direction="down" Icon={ArrowDown} label="Brake or reverse"/>
      <Control drive={drive} direction="up" Icon={ArrowUp} label="Accelerate"/>
    </div>
  </div>;
}
