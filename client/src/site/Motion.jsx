import {useLayoutEffect, useRef} from "react";
import {useLocation, useNavigationType} from "react-router-dom";
import {useReducedMotion} from "framer-motion";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

// Keep positions across page unmounts, including the switch to the map.
const positions = new Map();

export function PageMotion(){
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const reduced = useReducedMotion();
  const instance = useRef(null);
  const mounted = useRef(false);

  useLayoutEffect(()=>{
    if(reduced)return;
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("view-revealed");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:0,rootMargin:"0px 0px -6% 0px"});
    const elements=document.querySelectorAll("main section.chapter, main .company-about, main .journey, main .service-gallery, main .service-screen, .corporate .detail-section");
    elements.forEach(el=>{
      // Leave the first screen and focused controls immediately available.
      if(el.getBoundingClientRect().top<window.innerHeight)return;
      el.classList.add("view-pending");
      observer.observe(el);
    });
    return ()=>{
      observer.disconnect();
      elements.forEach(el=>el.classList.remove("view-pending","view-revealed"));
    };
  },[pathname,reduced]);

  useLayoutEffect(()=>{
    history.scrollRestoration = "manual";
    const desktop = matchMedia("(hover:hover) and (pointer:fine) and (min-width:801px)");
    function sync(){
      if(reduced || !desktop.matches){
        instance.current?.destroy();
        instance.current=null;
      }else if(!instance.current){
        const scroll = new Lenis({
          lerp:0.14,
          prevent:node=>node.matches?.("dialog, [data-lenis-prevent], textarea, select"),
        });
        scroll.on("scroll",ScrollTrigger.update);
        instance.current=scroll;
      }
    }
    sync();
    desktop.addEventListener("change",sync);
    const tick = time=>instance.current?.raf(time*1000);
    gsap.ticker.add(tick);
    return ()=>{
      desktop.removeEventListener("change",sync);
      gsap.ticker.remove(tick);
      instance.current?.destroy();
      instance.current=null;
    };
  },[reduced]);

  useLayoutEffect(()=>{
    const homeTop=pathname==="/" && (!hash || hash==="#home");
    const target = !homeTop && hash && document.getElementById(hash.slice(1));
    const restored = navigation==="POP" && !homeTop ? positions.get(key) : undefined;
    const destination = restored ?? (target || 0);
    // A route mount can refresh ScrollTrigger while native scrolling is in progress.
    // Jump on arrival and animate only subsequent links within this document.
    const immediate = !mounted.current || reduced || !target || navigation==="POP" || hash==="#content";
    mounted.current=true;
    ScrollTrigger.refresh();
    const scroll=instance.current;
    if(scroll){
      scroll.resize();
      scroll.scrollTo(destination,{immediate,force:true});
    }else{
      const top=typeof destination==="number"?destination:destination.getBoundingClientRect().top+window.scrollY;
      window.scrollTo({top,behavior:immediate?"instant":"smooth"});
    }
    if(target || navigation!=="POP"){
      const focus=target || document.querySelector("main");
      if(focus){
        if(!focus.hasAttribute("tabindex")) focus.tabIndex=-1;
        focus.focus({preventScroll:true});
      }
    }
    return ()=>{
      positions.set(key,window.scrollY);
      if(positions.size>80) positions.delete(positions.keys().next().value);
    };
  },[key,pathname,hash,navigation,reduced]);
  return null;
}

export function Reveal({children,className}){
  const ref=useRef(null);
  const reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced) return;
    const ctx=gsap.context(()=>{
      gsap.from(ref.current,{y:14,opacity:0,duration:.55,ease:"power2.out",clearProps:"transform,opacity",
        scrollTrigger:{trigger:ref.current,start:"top 95%",once:true}});
    },ref);
    return ()=>ctx.revert();
  },[reduced]);
  return <div ref={ref} className={className}>{children}</div>;
}
