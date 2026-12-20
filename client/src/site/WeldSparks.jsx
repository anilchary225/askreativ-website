import {forwardRef,useEffect,useImperativeHandle,useRef} from "react";

const WeldSparks=forwardRef(function WeldSparks(_,ref){
  const canvasRef=useRef(null);
  const emitRef=useRef(()=>{});
  useImperativeHandle(ref,()=>({emit:amount=>emitRef.current(amount)}),[]);
  useEffect(()=>{
    const canvas=canvasRef.current;
    const ctx=canvas?.getContext("2d");
    if(!ctx)return;
    const width=160,height=140,dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=width*dpr;canvas.height=height*dpr;
    ctx.scale(dpr,dpr);
    const particles=[];
    let frame=0,lastTime=0,flash=0;
    function draw(time){
      const dt=Math.min(2.5,(time-lastTime)/16.67||1);lastTime=time;
      ctx.clearRect(0,0,width,height);
      ctx.globalCompositeOperation="lighter";
      if(flash>0){
        const glow=ctx.createRadialGradient(80,70,0,80,70,14);
        glow.addColorStop(0,`rgba(255,255,235,${flash})`);
        glow.addColorStop(.3,`rgba(255,166,45,${flash*.7})`);
        glow.addColorStop(1,"rgba(255,95,15,0)");
        ctx.fillStyle=glow;ctx.fillRect(64,54,32,32);flash-=.13*dt;
      }
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i];
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.12*dt;p.life-=p.decay*dt;
        if(p.life<=0){particles.splice(i,1);continue;}
        ctx.strokeStyle=`rgba(255,${Math.round(95+150*p.life)},${Math.round(20+120*p.life)},${p.life})`;
        ctx.lineWidth=p.size*p.life;ctx.lineCap="round";
        ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2.8,p.y-p.vy*2.8);ctx.stroke();
      }
      if(particles.length||flash>0)frame=requestAnimationFrame(draw);
      else{frame=0;ctx.clearRect(0,0,width,height);}
    }
    emitRef.current=amount=>{
      if(!amount||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
      flash=1;
      const count=Math.min(18,4+Math.ceil(Math.abs(amount)*1.5));
      for(let i=0;i<count&&particles.length<140;i++){
        const angle=Math.random()*Math.PI*2,speed=1.4+Math.random()*4;
        particles.push({x:80+(Math.random()-.5)*4,y:70,vx:Math.cos(angle)*speed,
          vy:Math.sin(angle)*speed-1.8,life:1,decay:.025+Math.random()*.035,size:1+Math.random()*1.5});
      }
      if(!frame){lastTime=performance.now();frame=requestAnimationFrame(draw);}
    };
    return ()=>{cancelAnimationFrame(frame);emitRef.current=()=>{};};
  },[]);
  return <canvas ref={canvasRef} className="process-weld-sparks" aria-hidden="true"/>;
});
export default WeldSparks;
