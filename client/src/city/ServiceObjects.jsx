// Original vector objects. Stacked edges give the surfaces depth without another WebGL context.
import {useId} from "react";

export const treatments={
  branding:["#ffc3a1","#fc6032","Build a visual identity"],
  web:["#b8d7ff","#4772f7","Turn visits into bookings"],
  seo:["#cdffad","#54c58e","Show up in local search"],
  marketing:["#ffe798","#ffab39","Find the ads that work"],
  traditional:["#ffb9cd","#ff607b","Get noticed on the street"],
  apps:["#daceff","#9271ff","Make repeat orders easy"],
  erp:["#b9faff","#31bbd3","Connect orders and stock"],
  ai:["#ffc0ea","#ca7aef","Answer after hours"]
};

export default function ServiceObject({id}){
  const uid=useId(), ink="#101838", white="#fffdf8", blue="#3058fa", orange="#ff6328";
  const gradient=n=>"url(#"+uid+n+")";
  const silver=gradient("metal"), black=gradient("black"), glass=gradient("glass");
  const slab=(x,y,w,h,r,fill,d=7)=><>
    <rect x={x} y={y+d} width={w} height={h} rx={r} fill={black}/>
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke="white" strokeOpacity=".65" strokeWidth="1.5"/>
  </>;
  const dot=(x,y,r,c)=><circle cx={x} cy={y} r={r} fill={c}/>;
  const bars=(x,y)=>[36,64,51,92].map((h,i)=><g key={i}>{slab(x+34*i,y-h,24,h,6,i===3?orange:blue,4)}</g>);
  const objects={
    branding:()=> <g transform="translate(196 215)">
      {["#fa4734","#ff9442","#ffe582","#abdfc0","#3859ef",ink].map((color,i)=>
        <g key={color} transform={`rotate(${-64+i*22})`}>
          {slab(-35,-182,70,206,9,white,4)}
          <rect x="-30" y="-176" rx="5" width="60" height="112" fill={color}/>
          <text x="-27" y="-41" fontSize="15" fontWeight="bold">Aa</text>
          <path d="M-26 -32H23M-26 -25H5" stroke={ink} strokeWidth="3"/>
        </g>)}
      {dot(0,0,13,silver)}{dot(0,0,6,ink)}
    </g>,
    web:()=> <g transform="rotate(-9 180 140)">
      {slab(49,48,255,170,15,silver)}
      {[orange,"#ffc235","#3db98a"].map((c,i)=><circle key={c} cx={67+14*i} cy="65" r="4" fill={c}/>)}
      <rect x="59" y="80" width="235" height="127" rx="8" fill={black}/>
      <text x="75" y="137" fill="white" fontSize="41" fontWeight="bold">Aa</text>
      <path stroke="white" strokeWidth="4" d="M77 153H146M77 163H120"/>
      <rect x="76" y="177" width="47" height="13" rx="6" fill={orange}/>
      {dot(232,143,51,blue)}{dot(219,129,27,orange)}
      <path d="M190 149L201 241L225 218L245 251L263 240L243 208L276 200Z" fill={ink} stroke={white} strokeWidth="5"/>
    </g>,
    seo:()=> <g transform="rotate(-12 180 140)">
      {slab(50,65,238,147,19,white)}
      {[0,1,2].map(i=><path key={i} d={`M72 ${101+i*37}h123`} stroke={i? "#bccae8":blue} strokeWidth="13" strokeLinecap="round"/>)}
      <path stroke={black} d="M208 176l63 76" strokeWidth="33" strokeLinecap="round"/>
      {dot(185,127,83,ink)}{dot(185,119,82,silver)}{dot(185,119,68,glass)}
      <path d="M137 144l34-35 24 18 32-40m-31 1h32v31" fill="none" stroke={blue} strokeWidth="12" strokeLinejoin="round"/>
    </g>,
    marketing:()=> <g transform="rotate(-18 180 140)">
      {slab(93,130,40,107,12,black)}
      {slab(46,96,114,76,27,blue)}
      <path d="M116 95L251 38V230L116 174Z" fill={silver}/>
      <ellipse cx="248" cy="134" rx="45" ry="97" fill={orange} stroke="white" strokeWidth="4"/>
      <ellipse cx="252" cy="134" rx="34" ry="84" fill={black}/>
      <ellipse cx="233" cy="134" rx="14" ry="34" fill={silver}/>
      <path d="M310 132h27m-35-38 19-14m-19 90 19 14" stroke={ink} strokeWidth="9" strokeLinecap="round"/>
    </g>,
    traditional:()=> <g transform="skewY(-7) translate(0 21)">
      {slab(153,144,48,105,5,silver)}
      {slab(112,239,130,14,6,silver)}
      {slab(38,41,282,145,8,black)}
      <path fill={orange} d="M49 52H309V175H49Z"/>
      <text x="59" y="147" fontSize="92" fontWeight="900" letterSpacing="-8" fill={ink}>Hello</text>
      {[78,163,248].map(x=><g key={x}>{slab(x,29,35,12,4,silver,3)}</g>)}
    </g>,
    apps:()=> <g transform="rotate(14 180 140)">
      {slab(110,19,136,237,21,black)}
      <rect x="117" y="25" width="122" height="224" rx="16" fill={white}/>
      {slab(156,30,46,9,5,ink,0)}
      <rect x="126" y="56" width="104" height="72" rx="10" fill={blue}/>
      <path stroke={white} fill="none" d="M134 83H222V118H134ZM178 83V118M134 100H222"/>
      <path stroke={ink} strokeWidth="6" d="M129 145H201M129 159H185"/>
      {slab(128,202,100,30,15,orange,2)}
      {dot(244,167,41,ink)}{dot(244,162,41,"#9ff8a9")}
      <path d="M225 160l15 15 23-30" stroke={ink} fill="none" strokeWidth="9"/>
    </g>,
    erp:()=> <g transform="translate(180 207) scale(1 .55) rotate(-38)">
      {[0,1,2].map(i=><g key={i} transform={`translate(${49*i} ${-62*i})`}>{slab(-100,-100,200,200,18,[blue,orange,silver][i],17)}</g>)}
      <g transform="translate(98 -124)">{bars(-62,49)}</g>
    </g>,
    ai:()=> <g transform="rotate(-9 180 140)">
      {slab(38,47,219,126,38,black)}
      <path d="M78 150v58l68-56" fill={ink}/>
      {[91,145,199].map(x=><circle key={x} cx={x} cy="108" r="15" fill={silver}/>)}
      {slab(166,141,149,87,27,white)}
      <path d="M279 211v42l-52-37" fill={white}/>
      <path d="M201 176H278M201 195H251" stroke={blue} strokeWidth="10" strokeLinecap="round"/>
    </g>
  };
  return <svg className="service-object" aria-hidden="true" viewBox="0 0 360 280" fontFamily="Arial,sans-serif">
    <defs>{Object.entries({metal:["#fff","#e4ebfa","#adb8d4","#fff"],black:["#354672","#111b3b","#070c22"],glass:["#fff","#c6eeff","#87bcfb"]}).map(([n,colors])=>
      <linearGradient id={uid+n} key={n} x2=".65" y2="1">{colors.map((c,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={c}/>)}</linearGradient>)}</defs>
    {objects[id]()}
  </svg>
}
