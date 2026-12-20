const skies = {
  "9:00 am": ["#72cbe6","#ffe6b6","#89b4b5","#467d83","#164853",155,60],
  "2:00 pm": ["#398dd9","#d5f4ff","#799bc6","#386599","#133c68",340,33],
  "6:00 pm": ["#171950","#eb8393","#685394","#3a3973","#151c44",465,85],
  dusk: ["#f57961","#ffdc96","#d76a54","#8a455c","#27244a",415,71]
};

export default function CourtScene({time}){
  const [top,horizon,far,near,trees,x,y]=skies[time || "dusk"];
  const lit=time==="6:00 pm";
  return <svg className="court-scene" viewBox="0 0 640 288" aria-hidden="true">
    <defs>
      <linearGradient id="court-sky" x2="0" y2="1">
        <stop stopColor={top}/><stop offset="1" stopColor={horizon}/>
      </linearGradient>
      <linearGradient id="court-clay" x2="0" y2="1">
        <stop stopColor="#ff9754"/><stop offset="1" stopColor={lit?"#a64554":"#e85126"}/>
      </linearGradient>
      <pattern id="court-net" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M5 0H0V5" stroke="#241b35" fill="none" strokeWidth="1.2"/>
      </pattern>
      <g id="court-lamp" fill={trees}>
        <path d="M60 160L62 43H66L68 160ZM50 49L64 63L78 49Z"/>
        <rect x="41" y="30" width="46" height="22" rx="3"/>
        {[45,55,65,75].map(i=><path key={i} d={`M${i} 34h8v6h-8z m0 8h8v6h-8z`} fill={lit?"#fffbd5":"#b1b7c7"}/>)}
        {lit&&<path d="M42 48H86L302 288H0Z" fill="#fff6bc" opacity=".13"/>}
      </g>
    </defs>
    <path fill="url(#court-sky)" d="M0 0H640V160H0Z"/>
    <g className="court-sun" style={{transform:`translate(${x}px,${y}px)`}}>
      <circle r="45" fill="#fffac7" opacity=".18"/><circle r="34" fill="#fff8cd"/>
    </g>
    <path fill="#fff" opacity=".45" d="M93 59q14-7 35-6q19-18 42 0q24 0 40 6ZM380 40q21-5 50-5q16-12 32 0q30 0 44 5Z"/>
    <path fill={far} d="M0 101L96 84L137 97L226 56L303 94L358 79L420 108L523 62L640 101V160H0Z"/>
    <path fill={near} d="M0 69L98 108L158 85L270 123L343 96L410 117L533 94L640 64V160H0Z"/>
    <path fill={trees} d="M0 89Q100 91 196 126Q315 144 429 121Q557 94 640 96V169H0Z"/>
    {Array.from({length:36},(_,i)=>{
      const h=20+((i*37)%29)+Math.abs(i-17)*2;
      return <ellipse key={i} cx={i*18+5} cy={145-h/2} rx={4+i%5} ry={h/2} fill={trees}/>;
    })}
    <path fill="#17203d" d="M0 140H640V166H0Z"/>
    <path stroke="#fff" opacity=".35" d="M0 140H640M0 145H640M0 159H640"/>
    <path fill="#b63e29" d="M0 164H640V288H0Z"/>
    <path fill="url(#court-clay)" d="M188 170H452L655 288H-15Z"/>
    <path fill="none" stroke="#fff5dd" strokeWidth="2.5" d="M-15 288L188 170H452L655 288M68 288L220 170M572 288L420 170M201 185H439M118 249H522M320 185V249"/>
    <path fill="#6e253a" opacity=".42" d="M119 209H521L580 232H177Z"/>
    <path fill="url(#court-net)" stroke="#251d33" d="M119 177Q320 189 521 177V209H119Z"/>
    <path stroke="#fff7e9" fill="none" strokeWidth="4" d="M119 177Q320 189 521 177"/>
    <path stroke="#181d39" strokeWidth="7" strokeLinecap="round" d="M119 175V209M521 175V209"/>
    <use href="#court-lamp"/><use href="#court-lamp" transform="translate(640 0) scale(-1 1)"/>
  </svg>;
}
