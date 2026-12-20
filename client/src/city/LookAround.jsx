import gsap from "gsap";
import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Vector3 } from "three";

export default function LookAround({building,direction,onView,reducedMotion,speaking}) {
  const {gl,camera,invalidate}=useThree();
  const focus=useRef(null);
  useEffect(()=>{
    if(reducedMotion)return;
    const direction=new Vector3();
    camera.getWorldDirection(direction);
    const front=new Vector3(0,0,-1).applyAxisAngle(new Vector3(0,1,0),building.yaw*Math.PI/180);
    const close=speaking && direction.dot(front)>.985;
    const tween=gsap.to(camera,{zoom:close?(camera.aspect<1?2.65:2.15):1,duration:.65,ease:"power2.inOut",
      onUpdate:()=>{camera.updateProjectionMatrix();invalidate();}});
    return ()=>tween.kill();
  },[camera,building,invalidate,speaking,reducedMotion]);
  useEffect(()=>()=>{
    camera.zoom=1;
    camera.updateProjectionMatrix();
    invalidate();
  },[camera,invalidate]);
  useEffect(()=>{
    const canvas=gl.domElement;
    let drag=null;
    const forward=new Vector3();
    const base=building.yaw*Math.PI/180+Math.PI;
    const views=["front","services","door","teams"];
    let current="front";
    let tween;
    function aim(yaw,pitch){
      const next=views[(Math.round((yaw-base)/(Math.PI/2))+8)%4];
      if(next!==current) { current=next; onView(next); }
      forward.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
      camera.lookAt(forward.add(camera.position));
      invalidate();
    }
    focus.current=side=>{
      tween?.kill();
      camera.getWorldDirection(forward);
      const pose={yaw:Math.atan2(forward.x,forward.z),pitch:Math.asin(forward.y)};
      const delta=base+views.indexOf(side)*Math.PI/2-pose.yaw;
      const yaw=pose.yaw+Math.atan2(Math.sin(delta),Math.cos(delta));
      if(reducedMotion) aim(yaw,0);
      else tween=gsap.to(pose,{yaw,pitch:0,duration:.78,ease:"power2.inOut",onUpdate:()=>aim(pose.yaw,pose.pitch)});
    };
    function turn(dx,dy) {
      tween?.kill();
      camera.getWorldDirection(forward);
      const yaw=Math.atan2(forward.x,forward.z)+dx;
      const pitch=Math.max(-1.27,Math.min(1.27,Math.asin(forward.y)+dy));
      aim(yaw,pitch);
    }
    function start(e) {
      if(drag || e.button!==0) return;
      canvas.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    }
    function move(e) {
      if(!drag || drag.id!==e.pointerId) return;
      turn((e.clientX-drag.x)*Math.PI/canvas.clientWidth,(e.clientY-drag.y)*2/canvas.clientHeight);
      drag.x=e.clientX;
      drag.y=e.clientY;
    }
    function stop(e) { if(e.pointerId===drag?.id) drag=null; }
    function keys(e) {
      if(document.querySelector("dialog[open]")) return;
      const step={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];
      if(step) { e.preventDefault(); turn(...step); }
    }
    const handlers={pointerdown:start,pointermove:move,pointerup:stop,pointercancel:stop,lostpointercapture:stop};
    for(const [type,fn] of Object.entries(handlers)) canvas.addEventListener(type,fn);
    window.addEventListener("keydown",keys);
    return ()=>{
      tween?.kill();
      for(const [type,fn] of Object.entries(handlers)) canvas.removeEventListener(type,fn);
      window.removeEventListener("keydown",keys);
    };
  },[gl,camera,building,invalidate,onView,reducedMotion]);
  useEffect(()=>{ if(direction) focus.current(direction.side); },[direction]);
  return null;
}
