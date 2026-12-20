const CONTAINER_ID="GTM-W5RT7HL2";
let loaded=false;

export function syncTagManager(allowed){
  if(allowed && !loaded){
    loaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag("js",new Date());
    window.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});
    const script=document.createElement("script");
    script.async=true;
    script.src="https://www.googletagmanager.com/gtm.js?id="+CONTAINER_ID;
    document.head.appendChild(script);
  }else if(!allowed && loaded){
    // An executed container cannot be unloaded reliably. Reload with consent revoked.
    window.location.reload();
  }
}
