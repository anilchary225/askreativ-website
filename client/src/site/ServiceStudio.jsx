import {useEffect,useRef,useState} from "react";
import {useReducedMotion} from "framer-motion";
import * as T from "three";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {builders,releaseModels} from "./serviceModels";

// One WebGL context for the directory preview and all eight service illustrations.
// Copy completed frames to local 2D canvases so adjacent sections can share it.
function createStudio(){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  const room=new RoomEnvironment();
  const generator=new T.PMREMGenerator(renderer);
  const environment=generator.fromScene(room,.035);
  generator.dispose();room.dispose();
  const scene=new T.Scene();
  scene.environment=environment.texture;
  scene.environmentIntensity=.82;
  const key=new T.DirectionalLight(0xfff5e5,2.05);
  key.position.set(-4,7,5);
  const rim=new T.DirectionalLight(0xbedaff,2.8);
  rim.position.set(3,4,-5);
  scene.add(key,rim);
  const camera=new T.OrthographicCamera(-2.55,2.55,2.55,-2.55,.1,40);
  camera.position.z=12;
  const models=new Map();
  function draw(canvas,id,angle,phase){
    let model=models.get(id);
    if(!model){
      const product=new T.Group();
      builders[id](product);
      model=new T.Group();
      model.add(product);
      models.set(id,model);
    }
    model.children[0].userData.pose?.(phase);
    model.rotation.set(id==="erp"?.42:.24,(id==="marketing"?-.34:id==="traditional"?.32:-.32)+angle,.025);
    scene.add(model);
    const size=Math.min(896,Math.round(canvas.clientWidth*Math.min(2.5,window.devicePixelRatio||1)));
    if(!size){scene.remove(model);return}
    if(canvas.width!==size)canvas.width=canvas.height=size;
    if(renderer.domElement.width!==size)renderer.setSize(size,size,false);
    renderer.render(scene,camera);
    canvas.getContext("2d").drawImage(renderer.domElement,0,0);
    scene.remove(model);
  }
  function dispose(){
    for(const model of models.values())model.traverse(o=>{
      o.geometry?.dispose();
      if(o.material?.map){o.material.map.dispose();o.material.dispose()}
    });
    releaseModels();environment.dispose();renderer.dispose();renderer.forceContextLoss();
  }
  return {draw,dispose};
}

let studio,users=0;
export default function ServiceStudio({id,fallback,progress}){
  const ref=useRef(null);
  const reduced=useReducedMotion();
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const canvas=ref.current;
    let frame,visible=false,last;
    users++;
    function render(){
      frame=0;
      if(!visible)return;
      const rect=canvas.getBoundingClientRect();
      const scrollOffset=(innerHeight/2-rect.top-rect.height/2)/innerHeight;
      const angle=reduced?0:Math.round(Math.max(-.28,Math.min(.28,scrollOffset*.65))*100)/100;
      const phase=reduced?1:Math.round((progress?.current.value??1)*60)/60;
      const signature=angle+":"+canvas.clientWidth+":"+phase;
      if(signature===last)return;
      last=signature;
      try{
        studio??=createStudio();
        canvas.getContext("2d").clearRect(0,0,canvas.width,canvas.height);
        studio.draw(canvas,id,angle,phase);
        setReady(true);
      }catch{setReady(false);observer.disconnect()}
    }
    function schedule(){if(visible&&!frame)frame=requestAnimationFrame(render)}
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      schedule();
    },{rootMargin:"80px"});
    const track=progress?.current;
    if(track)track.draw=schedule;
    observer.observe(canvas);
    if(!reduced)window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    return ()=>{
      if(track)track.draw=null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      if(!--users){studio?.dispose();studio=null}
    };
  },[id,reduced,progress]);
  return <div className="service-studio" aria-hidden="true">
    {!ready&&fallback}
    <canvas ref={ref} style={{opacity:ready?1:0}}/>
  </div>;
}
