import {createContext,useContext,useEffect,useRef,useState} from "react";
import {Link} from "react-router-dom";
import {ArrowRight} from "lucide-react";
import {clearPreferences,readConsent,writeConsent} from "./consentStorage";
import {syncTagManager} from "./tagManager";

const Consent=createContext(null);
export const useCookieConsent=()=>useContext(Consent);

export function CookieProvider({children}){
  const [choice,setChoice]=useState(readConsent);
  const [managing,setManaging]=useState(false);
  const [draft,setDraft]=useState(false);
  const [draftAnalytics,setDraftAnalytics]=useState(false);
  const [exiting,setExiting]=useState(false);
  const [hasScrolled,setHasScrolled]=useState(false);
  const exitTimer=useRef(null);
  const dialog=useRef(null);
  const preferences=choice?.preferences===true;
  const analytics=choice?.analytics===true;
  const needsChoice=!choice || choice.version<2;
  useEffect(()=>{syncTagManager(analytics);},[analytics]);
  useEffect(()=>{if(!preferences)clearPreferences();},[preferences]);
  useEffect(()=>{
    if(!needsChoice || hasScrolled)return;
    // Route transitions and scroll restoration can emit scroll events on refresh.
    // Listen for deliberate scrolling gestures instead.
    let touchY=null;
    const reveal=()=>setHasScrolled(true);
    const wheel=e=>{
      if(e.isTrusted && !e.ctrlKey && Math.abs(e.deltaY)>1 && !e.target.closest?.("dialog"))reveal();
    };
    const touchStart=e=>{touchY=e.touches[0]?.clientY??null;};
    const touchMove=e=>{
      if(e.isTrusted && touchY!==null && Math.abs((e.touches[0]?.clientY??touchY)-touchY)>12 &&
        !e.target.closest?.("dialog"))reveal();
    };
    const key=e=>{
      if(!e.isTrusted || e.ctrlKey || e.metaKey || e.altKey ||
        e.target.closest?.("input,textarea,select,button,a,dialog,[contenteditable]"))return;
      if(["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(e.key))reveal();
    };
    window.addEventListener("wheel",wheel,{passive:true});
    window.addEventListener("touchstart",touchStart,{passive:true});
    window.addEventListener("touchmove",touchMove,{passive:true});
    window.addEventListener("keydown",key);
    return ()=>{
      window.removeEventListener("wheel",wheel);
      window.removeEventListener("touchstart",touchStart);
      window.removeEventListener("touchmove",touchMove);
      window.removeEventListener("keydown",key);
    };
  },[needsChoice,hasScrolled]);
  useEffect(()=>()=>clearTimeout(exitTimer.current),[]);
  useEffect(()=>{
    const element=dialog.current;
    if(managing&&!element.open)element.showModal();
    if(!managing&&element.open)element.close();
  },[managing]);
  function slideBannerDown(){
    if(!needsChoice || exiting)return;
    setExiting(true);
    clearTimeout(exitTimer.current);
    exitTimer.current=setTimeout(()=>setExiting(false),850);
  }
  function save(allow,allowAnalytics){
    slideBannerDown();
    writeConsent(allow,allowAnalytics);
    if(!allow)clearPreferences();
    setChoice({version:2,preferences:allow,analytics:allowAnalytics});
    setManaging(false);
  }
  function openSettings(){slideBannerDown();setDraft(preferences);setDraftAnalytics(analytics);setManaging(true);}
  return <Consent.Provider value={{preferences,openSettings}}>
    {children}
    {((hasScrolled && needsChoice && !managing) || exiting) && <section className={`cookie-banner${exiting?" cookie-banner-exiting":""}`} aria-label="Cookie choices" inert={exiting ? true : undefined}>
      <div className="cookie-banner-content">
        <h2>Your cookie choices</h2>
        <p>A necessary cookie remembers your choice for up to 180 days. With permission, we remember theme and sound preferences and use Google Analytics to understand website visits. Choose Required only to decline optional cookies. Change your choice anytime in Cookie settings. <Link to="/privacy-policy">Privacy policy</Link></p>
      </div>
      <div className="cookie-actions">
        <button type="button" onClick={()=>save(true,true)}>Accept all</button>
        <button type="button" onClick={()=>save(false,false)}>Required only</button>
        <button type="button" className="cookie-manage" onClick={openSettings}>Manage preferences <ArrowRight size={16} aria-hidden="true"/></button>
      </div>
    </section>}
    <dialog ref={dialog} className="cookie-dialog" aria-labelledby="cookie-dialog-title" onClose={()=>setManaging(false)}>
      <h2 id="cookie-dialog-title">Cookie preferences</h2>
      <p>Choose which optional settings and analytics to allow.</p>
      <div className="cookie-option"><strong>Required cookies</strong><span>Always on</span><p>Remembers your consent choice for up to 180 days.</p></div>
      <div className="cookie-option"><label><input type="checkbox" checked={draft} onChange={e=>setDraft(e.target.checked)}/> Preferences</label><p>Remembers your theme and city sound settings across visits. Theme stays set in the current tab without this option.</p></div>
      <div className="cookie-option"><label><input type="checkbox" checked={draftAnalytics} onChange={e=>setDraftAnalytics(e.target.checked)}/> Analytics</label><p>Allows Google Tag Manager and Google Analytics to measure website visits.</p></div>
      <div className="cookie-actions"><button type="button" onClick={()=>save(draft,draftAnalytics)}>Save choices</button>
        <button type="button" onClick={()=>save(false,false)}>Required only</button>
        <button type="button" onClick={()=>setManaging(false)}>Cancel</button></div>
    </dialog>
  </Consent.Provider>;
}

export function CookieSettingsButton(){
  const {openSettings}=useCookieConsent();
  return <button type="button" className="cookie-settings-link" onClick={openSettings}>Cookie settings</button>;
}
