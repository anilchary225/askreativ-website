import { useCallback, useEffect, useRef, useState } from "react";
import {useCookieConsent} from "../site/CookieConsent";

// This graph is created only from a user gesture. Reuse it across restarts.
function engineAudio() {
  const ctx=new AudioContext();
  const output=ctx.createGain();
  output.gain.value=0;
  output.connect(ctx.destination);
  const motor=ctx.createGain();
  motor.gain.value=.08;
  motor.connect(output);
  const voices=[1,2.01,3.99,6.02].map((ratio,i)=>{
    const source=ctx.createOscillator();
    source.type=i===0?"triangle":"sine";
    source.frequency.value=30*ratio;
    const gain=ctx.createGain();
    gain.gain.value=[1,.65,.36,.14][i];
    source.connect(gain).connect(motor);
    source.start();
    return {source,ratio};
  });
  const road=ctx.createBufferSource();
  const buffer=ctx.createBuffer(1,2*ctx.sampleRate,ctx.sampleRate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
  road.buffer=buffer;
  road.loop=true;
  const filter=ctx.createBiquadFilter();
  filter.type="bandpass";
  filter.frequency.value=550;
  const tyres=ctx.createGain();
  tyres.gain.value=0;
  road.connect(filter).connect(tyres).connect(output);
  road.start();

  function chime(notes) {
    notes.forEach((hz,i)=>{
      const start=ctx.currentTime+i*.1;
      const tone=ctx.createOscillator();
      const gain=ctx.createGain();
      tone.frequency.value=hz;
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(.09,start+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,start+.55);
      tone.connect(gain).connect(output);
      tone.start(start);
      tone.stop(start+.56);
    });
  }

  return {ctx,output,update(car){
    const t=ctx.currentTime;
    const speed=Math.abs(car.speed);
    const braking=car.speed>0 && car.keys.has("down");
    const throttle=car.keys.has("up") || (car.speed<0 && car.keys.has("down"));
    const gear=speed<9?0:speed<18?1:2;
    const pitch=31+speed*6-gear*27+(throttle?12:0)+Math.sin(t*12)*1.3;
    for(const {source,ratio} of voices) source.frequency.setTargetAtTime(pitch*ratio,t,.09);
    motor.gain.setTargetAtTime(throttle?.145:.075,t,.065);
    filter.frequency.setTargetAtTime(braking?1450:400+speed*18,t,.05);
    tyres.gain.setTargetAtTime(speed*(braking?.005:.002),t,.08);
  },chime};
}

export default function useDriveSound(drive) {
  const {preferences}=useCookieConsent();
  const audio=useRef(null);
  const [enabled,setEnabled]=useState(()=>{
    try { return !preferences || localStorage.getItem("city-muted")!=="true"; } catch { return true; }
  });
  useEffect(()=>{
    try{if(preferences)localStorage.setItem("city-muted",String(!enabled));}catch{/* Session only. */}
  },[enabled,preferences]);
  const unlock=useCallback(()=>{
    try {
      audio.current??=engineAudio();
      audio.current.ctx.resume().catch(()=>setEnabled(false));
    } catch { setEnabled(false); }
  },[]);
  useEffect(()=>()=>{ audio.current?.ctx.close(); audio.current=null; },[]);
  useEffect(()=>{
    if(!drive || !enabled || !audio.current) return;
    const {ctx,output,update,chime}=audio.current;
    let count=drive.visited.size;
    const sync=()=>{
      if(document.hidden) return;
      update(drive);
      if(drive.visited.size>count) chime(drive.visited.size===9?[523,659,784,1047,1319]:[659,988]);
      count=drive.visited.size;
    };
    const focus=()=>output.gain.setTargetAtTime(document.hidden?0:.8,ctx.currentTime,.035);
    focus();
    document.addEventListener("visibilitychange",focus);
    const timer=setInterval(sync,50);
    return ()=>{
      clearInterval(timer);
      document.removeEventListener("visibilitychange",focus);
      output.gain.setTargetAtTime(0,ctx.currentTime,.035);
    };
  },[drive,enabled]);
  function toggle(){
    if(!enabled) unlock();
    setEnabled(!enabled);
  }
  return {enabled,toggle,start:()=>{if(enabled) unlock();}};
}
