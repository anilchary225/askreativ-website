import CrossingHeadline from "../site/CrossingHeadline";
import CompanyStory from "../site/CompanyStory";
import { ThemeToggle, useTheme } from "../site/Theme";
import WhatsAppLink from "../site/WhatsAppLink";
import { useLocation, useNavigate } from "react-router-dom";
import { PageMotion } from "../site/Motion";
import HomeClients from "./HomeClients";
import HomeStats from "./HomeStats";
import Home from "./Home";
import ServiceStory from "./ServiceStory";
import Reception from "./Reception";
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import useDriveSound from "./useDriveSound";
import DriveHUD from "./DriveHUD";
import { createDrive } from "./drive";
import { CarFront, DoorOpen, ArrowLeft, House, Maximize2, ZoomIn } from "lucide-react";
import { cityDirectory } from "./buildings/catalog";
import "./city.css";

const CityScene = lazy(async () => {
  const scene = import("./CityScene");
  await document.fonts?.load('600 24px "Oswald Variable"').catch(() => {});
  return scene;
});

class SceneErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Askreative City could not start its 3D renderer.", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function SceneUnavailable({ onUnavailable }) {
  useEffect(() => onUnavailable(), [onUnavailable]);
  return null;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

export default function CityHero({children}) {
  const reducedMotion = useReducedMotion();
  const {night}=useTheme();
  const [command, setCommand] = useState({type:"home",index:0});
  const home=command.type==="home";
  const route = useLocation();
  const navigate = useNavigate();
  useEffect(()=>{
    if(!home && route.hash){
      navigate("/",{replace:true});
    }
  },[home,route.hash,navigate]);
  const lastPreview=useRef(0);
  const preview=index=>{
    lastPreview.current=index;
    setCommand({type:"home",index});
  };
  const fullscreenOwned=useRef(false);
  useEffect(()=>{
    if(!home) window.scrollTo({top:0,behavior:"instant"});
    if(home && fullscreenOwned.current){
      fullscreenOwned.current=false;
      if(document.fullscreenElement) document.exitFullscreen()?.catch(()=>{});
    }
  },[home]);
  const explore=()=>{
    if(matchMedia("(pointer: coarse)").matches && document.fullscreenEnabled && !document.fullscreenElement){
      document.documentElement.requestFullscreen({navigationUI:"hide"})
        .then(()=>{fullscreenOwned.current=true;}).catch(()=>{/* Use the full visual viewport on unsupported browsers. */});
    }
    setMoving(!reducedMotion);
    setCommand({type:reducedMotion?"skip":"intro"});
  };
  const [drive,setDrive]=useState(null);
  const sound=useDriveSound(drive);
  const [area,setArea]=useState("reception");
  const traveling=area!=="reception" && area!=="office";
  const openOffice=useCallback(()=>setArea("toOffice"),[]);
  const arrive=useCallback(route=>{
    player.current=null;
    setArea(route==="toOffice"?"office":"reception");
    setView("front");
    turn(null);
    if(route==="exitOffice"){
      setMoving(true);
      setCommand(previous=>({type:"leave",building:previous.building}));
    }
  },[]);
  const [view,setView]=useState("front");
  const [direction,turn]=useState(null);
  const speech=useRef(null);
  const player=useRef(null);
  const [speaking,setSpeaking]=useState(false);
  const [topic,setTopic] = useState(null);
  const [selected, setSelected] = useState(null);
  const [ready, setReady] = useState(false);
  const [moving, setMoving] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const select = useCallback((building) => {
    setTopic(null);
    setView("front");
    turn(null);
    setSelected(building);
    setMoving(true);
    setCommand({ type: "building", building });
  }, []);

  const enter = () => {
    // Prime this same element during the user gesture, before the camera walk.
    const audio = new Audio("data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==");
    audio.play().catch(()=>{});
    player.current=audio;
    setTopic(null);
    setView("front");
    setMoving(true);
    setCommand({type:"enter", building:selected});
  };

  const returnToCity = useCallback(() => {
    if (command.type === "leave" || traveling) return;
    if (area==="office") {setArea("exitOffice");return;}
    if (command.type === "enter") {
      setMoving(true);
      setCommand({type:"leave", building:selected});
      return;
    }
    setDrive(null);
    setSelected(null);
    setMoving(true);
    setCommand({ type: selected ? "return" : "overview" });
  }, [selected, command.type, area, traveling]);

  const goHome=useCallback(()=>{
    setMoving(!reducedMotion);
    setCommand({type:reducedMotion?"home":"toHome",index:lastPreview.current});
  },[reducedMotion]);

  const skipIntro = () => {
    setMoving(false);
    if(command.type==="toHome") preview(lastPreview.current);
    else setCommand({ type: "skip" });
  };

  const handleReady = useCallback(() => setReady(true), []);
  const handleSettled = useCallback(() => {
    if(command.type==="toHome"){
      setMoving(false);
      setCommand({type:"home",index:lastPreview.current});
    } else if (command.type === "leave") {
      setSelected(null);
      setCommand({type:"return"});
    } else setMoving(false);
  }, [command.type]);
  const handleUnavailable = useCallback(() => {
    setUnavailable(true);
    setReady(false);
    setMoving(false);
  }, []);
  const fallback = <SceneUnavailable onUnavailable={handleUnavailable} />;

  useEffect(() => {
    function handleKey(event) {
      if (event.key!=="Escape") return;
      if(selected || drive) returnToCity();
      else if(!home && !moving) goHome();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selected, drive, returnToCity, home, moving, goHome]);

  const hero=useRef(null);
  const [visible,setVisible]=useState(true);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(hero.current);
    return ()=>observer.disconnect();
  },[]);
  return (<>
    <section ref={hero} id="home" className={home?"city-hero":"city-hero map-open"} aria-label="Askreative City" aria-busy={!ready && !unavailable}>
      {!home && <h1 className="sr-only">ASKreativ city map</h1>}
      {!home && !ready && <div className="city-status" role="status">
        {unavailable ? "The 3D city could not load. Check that WebGL is enabled and reload." : "Loading city…"}
      </div>}
      {!unavailable && (
        <div className={drive?"city-canvas driving":"city-canvas"} data-ready={ready}>
          <SceneErrorBoundary fallback={fallback}>
            <Suspense fallback={null}>
              <CityScene paused={home && !visible} facadeReady={!moving} area={area} route={traveling?area:null} openOffice={openOffice} arrive={arrive}
                direction={direction} onView={setView} speech={speech} speaking={speaking} topic={topic} onTopic={setTopic} looking={!moving && command.type==="enter"} drive={drive} night={night} command={command} selected={selected} onSelect={home || moving ? null : select}
                onReady={handleReady} onSettled={handleSettled} reducedMotion={reducedMotion} />
            </Suspense>
          </SceneErrorBoundary>
        </div>
      )}
      {home ? <Home index={command.index} preview={preview} open={explore} visit={select}
        ready={ready} unavailable={unavailable}/> :
      <ThemeToggle className="city-map-action city-theme"/>}
      {ready && (command.type === "intro" || command.type==="toHome") && moving && (
        <button className="city-map-action" type="button" onClick={skipIntro}>Skip flyover</button>
      )}
      {selected && !moving && command.type === "building" && (
        <button className="city-enter" onClick={enter} aria-label={"Enter " + selected.name}>
          <DoorOpen size={19}/> Enter
        </button>
      )}
      {selected && !moving && command.type === "enter" && area==="office" && <>
        <div className="look-hint">Workspace · Drag to look around</div>
        <button className="city-enter" onClick={()=>setArea("toReception")}><ArrowLeft size={17}/> Reception</button>
      </>}
      {selected && !moving && command.type === "enter" && area==="reception" && <Reception openOffice={openOffice} building={selected} topic={topic}
        setTopic={setTopic} view={view} turn={side=>turn({side})} player={player.current} speechClock={speech} setSpeaking={setSpeaking}/>}
      {selected && !traveling && command.type !== "leave" && (
        <button className="city-map-action" type="button" onClick={returnToCity}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to city
        </button>
      )}
      {!home && ready && !moving && !selected && !drive && (
        <button className="city-map-action city-frame" type="button" onClick={()=>{
          setMoving(!reducedMotion);
          setCommand({type:command.type==="fit"?"fill":"fit"});
        }}>
          {command.type==="fit"?<><ZoomIn size={16}/>Fill screen</>:<><Maximize2 size={16}/>Show all buildings</>}
        </button>
      )}
      {!home && !moving && !selected && !drive && <button className="city-map-action city-home" onClick={goHome}><House size={17}/> Home</button>}
      {!home && ready && !moving && !selected && !drive && (
        <button className="city-map-action" onClick={()=>{sound.start();setDrive(createDrive());}}><CarFront size={18}/> Drive</button>
      )}
      {drive && <DriveHUD sound={sound} drive={drive} exit={returnToCity}/>}
      {!home && !moving && !drive && !selected && <nav aria-label="Buildings" className="city-keyboard">
        {cityDirectory.map(building => (
          <button key={building.id} type="button" aria-pressed={selected?.id === building.id}
            onClick={() => select(building)}>{building.name}</button>
        ))}
      </nav>}
      <div className="sr-only" aria-live="polite">{selected && selected.name + ". " + selected.description}</div>
    </section>
    {home && <><WhatsAppLink/><PageMotion/><HomeStats/><HomeClients/>
      <CrossingHeadline lines={[["Get","discovered"],["Build","trust"],["Turn clicks into","enquiries"]]}/>
      <CompanyStory/><ServiceStory/>{children}</>}
  </>);
}
