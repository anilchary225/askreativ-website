import {useLayoutEffect,useRef} from "react";
import {useReducedMotion} from "framer-motion";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Contours follow the original 882 × 152 artwork, in its own pixel coordinates.
const letters=[
  "M7 103L55 17H70L118 103H96L63 40L28 103Z",
  "M207 17H144Q119 17 119 42Q119 67 143 67H181Q193 67 193 77Q193 87 182 87H120V103H186Q211 103 211 76Q211 51 185 51H148Q137 51 137 42Q137 33 148 33H207Z",
  "M229 17H247V103H229Z M248 55L287 17H310L272 56L315 103H290Z",
  "M323 103V17H388Q418 17 418 46Q418 72 394 75L420 103H398L359 61H386Q399 61 399 47Q399 33 386 33H341V103Z",
  "M430 17H516V33H430Z M430 53H514V69H430Z M430 87H516V103H430Z",
  "M524 103L570 17H585L632 103H610L578 40L546 103Z",
  "M617 17H713V33H675V103H655V33H617Z",
  "M725 17H743V103H725Z",
  "M760 17H782L818 81L853 17H876L827 103H809Z"
];
const rough=[
 "M12 111L63 11L112 111 M114 96L190 95Q207 92 201 72Q198 58 184 59L138 58Q122 52 130 33Q134 23 150 25L215 24",
 "M237 113L238 9 M308 10L257 55L312 111 M332 111L331 24L395 25Q414 28 406 56Q402 72 369 66L413 109",
 "M421 26L523 24 M421 60L521 62 M422 96L525 94 M532 109L577 13L626 112 M609 25L720 24 M666 10L664 111 M733 9L735 111 M765 11L818 105L870 10",
 "M1 135L129 134 M137 124H743 M137 145L743 146 M752 136L884 134"
];
const rules=[17,60,103,124,146].map(y=>"M-29 "+y+"H911").concat(
 [7,63,118,228,323,430,517,578,665,743,818,876].map(x=>"M"+x+" -22V168"),
 ["M-7 137L80 -23M40 -23L131 137M508 134L596 -25M555 -22L641 140M741 -14L846 155M790 154L890 -12"]
);
export default function BrandAssembly(){
  const root=useRef(null);
  const reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>{
      const select=gsap.utils.selector(root);
      const pen=select(".draw-pen")[0];
      const tl=gsap.timeline({paused:true,repeat:-1,defaults:{ease:"none"}});
      gsap.set(".draw-original",{clipPath:"inset(0 100% 0 0)"});
      gsap.set(".draw-lines",{opacity:1});
      tl
        .from(".draw-rule",{strokeDashoffset:1,stagger:.027,duration:.5},0)
        .from(".draw-dim",{opacity:0,stagger:.12,duration:.32},.45)
        .from(".draw-sketch",{strokeDashoffset:1,stagger:.18,duration:.58},.66)
        .to(pen,{opacity:1,duration:.12},1.67);
      let at=1.68;
      select(".draw-contour").forEach(path=>{
        const length=path.getTotalLength(),duration=length/1110;
        const cursor={distance:0};
        tl.fromTo(path,{strokeDashoffset:1},{strokeDashoffset:0,duration},at)
          .to(cursor,{distance:length,duration,onUpdate:()=>{
            const point=path.getPointAtLength(cursor.distance);
            pen.setAttribute("transform","translate("+point.x+" "+point.y+") rotate("+(-32*Math.max(0,(point.x-660)/216))+")");
          }},at);
        at+=duration;
      });
      tl.to(pen,{opacity:0,duration:.14},at)
        .from(".draw-sub",{opacity:0,duration:.35},at-.2)
        .to(".draw-sketch",{opacity:0,duration:.48},at)
        .to(".draw-original",{clipPath:"inset(0 0% 0 0)",duration:1.66,ease:"power1.inOut"},at+.28)
        .to(".draw-lines",{opacity:0,duration:.55},at+1.72)
        .to(".draw-original",{opacity:0,duration:.4},at+4.27);
      ScrollTrigger.create({trigger:root.current,start:"top bottom",end:"bottom top",animation:tl,toggleActions:"play pause resume pause"});
    },root);
    return ()=>ctx.revert();
  },[reduced]);
  return <div className="brand-drawing" ref={root}>
    <div className="brand-assembly">
      {!reduced&&<svg aria-hidden="true" viewBox="0 0 882 152" className="draw-lines" fill="none" stroke="currentColor">
        <g opacity=".34" strokeWidth="1.35">
          {rules.map(d=><path className="draw-rule" key={d} d={d} pathLength="1"/>)}
        </g>
        <g strokeWidth="1.6" className="draw-measure">
          <g className="draw-dim"><path d="M7 -70V-12M876 -70V-12M7 -49H389M493 -49H876M16 -55L7 -49L16 -43M867 -55L876 -49L867 -43"/><text x="441" y="-41">869 px</text></g>
          <g className="draw-dim"><path d="M-26 17H-6M-26 103H-6M-19 17V103M-25 25L-19 17L-13 25M-25 95L-19 103L-13 95"/><text transform="translate(-34 60) rotate(-90)">86 px</text></g>
          <g className="draw-dim"><path d="M140 158V212M742 158V212M140 192H389M493 192H742" strokeDasharray="6 5"/><text x="441" y="200">602 px</text></g>
          <g className="draw-dim"><circle cx="63" cy="60" r="43"/><circle cx="578" cy="60" r="43"/><circle cx="818" cy="60" r="43"/></g>
        </g>
        <g strokeLinecap="round" strokeLinejoin="round">
          {rough.map(d=><g key={d}><path className="draw-sketch" pathLength="1" d={d} opacity=".58" strokeWidth="2.4"/><path className="draw-sketch" pathLength="1" d={d} transform="translate(3 -3)" opacity=".24" strokeWidth="2"/></g>)}
          {letters.map(d=><path key={d} d={d} className="draw-contour" pathLength="1" strokeWidth="2.5"/>)}
        </g>
        <g className="draw-sub"><path d="M8 135H128M754 135H876" strokeWidth="3"/><text x="140" y="146" textLength="602" lengthAdjust="spacing" fontFamily="Arial" fontWeight="bold" fontSize="30">GLOBAL SOLUTIONS</text></g>
        <g className="draw-pen" transform="translate(7 103)" opacity="0" stroke="none">
          <g transform="rotate(36)">
            <path d="M0 0L-11 -32H11Z" fill="#e4bd8e"/><path d="M0 0L-4 -11H4Z" fill="#232331"/>
            <rect x="-11" y="-145" width="22" height="114" rx="2" fill="#f25e23"/><path d="M-6 -145V-31" stroke="#ffb58a" strokeWidth="4"/>
            <rect x="-11" y="-158" width="22" height="16" fill="#a7b2c5"/><rect x="-11" y="-175" width="22" height="18" rx="5" fill="#223d96"/>
          </g>
        </g>
      </svg>}
      <img className="draw-original" src="/askreativ-logo.webp" width="882" height="152" alt="AsKreativ Global Solutions"/>
    </div>
  </div>;
}
