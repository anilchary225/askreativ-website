import { OfficeWalk } from "./Workspace";
import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, OrbitControls, useEnvironment, useGLTF, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { BackSide, PCFShadowMap, Vector3, TOUCH } from "three";
import gsap from "gsap";
import LookAround from "./LookAround";
import Lobby from "./Lobby";
import { threshold } from "./Entrance";
import PublicRealm from "./PublicRealm";
import DriveScene from "./DriveScene";
import StreetLife from "./StreetLife";
import CityGround from "./CityGround";
import { receptionist, clients } from "./officeGuide";
import { cityDirectory } from "./buildings/catalog";
import { buildings } from "./buildings";

const overview = new Vector3(0, 260, 420);
const center = new Vector3();
const startOfFlyover = new Vector3(-198, 277, 477);

// Run one camera path in both directions. Capture the live orbit on return
// so a visitor can pan, rotate or zoom without snapping to a preset first.
function cityFlight({camera,orbit,size,invalidate,hero,map,reverse,done}){
  const state={progress:reverse?1:0};
  const ease=gsap.parseEase("power2.inOut");
  const rise=gsap.parseEase("power1.inOut");
  const start=hero.position.clone().sub(hero.target);
  const end=map.position.clone().sub(map.target);
  const bearing=Math.atan2(start.x,start.z);
  const delta=Math.atan2(end.x,end.z)-bearing;
  const arc=Math.atan2(Math.sin(delta),Math.cos(delta));
  const from=Math.hypot(start.x,start.z), to=Math.hypot(end.x,end.z);
  const flight=gsap.to(state,{progress:reverse?0:1,duration:2.65,ease:"none",
    onUpdate(){
      const t=state.progress;
      const p=ease(t);
      const shift=1-ease(Math.min(1,t*2.2));
      const angle=bearing+arc*p;
      const radius=from+(to-from)*p;
      orbit.target.lerpVectors(hero.target,map.target,p);
      const lift=end.y<85 ? Math.sin(t*Math.PI)*110 : 0;
      const height=start.y+(end.y-start.y)*rise(Math.min(1,t/.85))+lift;
      camera.position.set(radius*Math.sin(angle),height,radius*Math.cos(angle)).add(orbit.target);
      camera.lookAt(orbit.target);
      camera.fov=40+(map.fov-40)*p;
      camera.setViewOffset(size.width,size.height,hero.x*shift,hero.y*shift,size.width,size.height);
      invalidate();
    },onComplete:done});
  return ()=>flight.kill();
}

function CameraRig({ command, reducedMotion, onSettled, door }) {
  const controls = useRef(null);
  const finishedIntro = useRef(null);
  const completedReturn = useRef(null);
  const completedFrame = useRef(null);
  const completedEntry = useRef(null);
  const { camera, invalidate, size } = useThree();
  // Do not restart the walk when mobile browser chrome changes the viewport.
  const walking = command.type==="enter" || command.type==="leave";
  const width=walking ? null : size.width;
  const height=walking ? null : size.height;
  const commandRef = useRef(command);
  commandRef.current = command;

  useLayoutEffect(() => {
    const orbit = controls.current;
    const entering = command.type === "enter";
    const leaving = command.type === "leave";
    camera.near=entering || leaving ? .075 : .5;
    if(command.type==="home" || command.type==="toHome"){
      const b=cityDirectory[command.index];
      const portrait=camera.aspect<=1;
      // Frame both the roof and the forecourt above the building picker.
      const span=Math.max(b.height*(portrait ? 2.65 : 1.82),
        (b.width+b.depth*.55)/(portrait ? .79 : .49)/camera.aspect);
      const angle=(b.yaw+32)*Math.PI/180;
      const distance=span/(2*Math.tan(Math.PI/9));
      const tilt=b.id==="hq" ? .29 : .43;
      orbit.enabled=false;
      const target=new Vector3(...b.position);
      target.y+=b.height*.44;
      const position=target.clone().add(new Vector3(
        Math.sin(angle)*Math.cos(tilt),Math.sin(tilt),Math.cos(angle)*Math.cos(tilt)
      ).multiplyScalar(distance));
      const x=portrait ? 0 : -size.width*.207;
      const y=portrait ? -size.height*.105 : size.height*.032;
      if(command.type==="toHome"){
        if(reducedMotion){onSettled();return;}
        return cityFlight({camera,orbit,size,invalidate,reverse:true,done:onSettled,
          hero:{position,target,x,y},
          map:{position:camera.position.clone(),target:orbit.target.clone(),fov:camera.fov}});
      }
      orbit.target.copy(target);
      camera.position.copy(position);
      camera.lookAt(target);
      camera.fov=40;
      camera.setViewOffset(size.width,size.height,x,y,size.width,size.height);
      camera.updateMatrixWorld(true);
      invalidate();
      return;
    }
    const playIntro=command.type==="intro" && command!==finishedIntro.current;
    const offset= camera.view?.enabled ? {x:camera.view.offsetX,y:camera.view.offsetY} : {x:0,y:0};
    if(!playIntro && !command.building) camera.clearViewOffset();
    const portraitAngle = camera.aspect < 1.02 && !command.building;
    // Frame streets vertically on phones. The optional overview fits all nine plots.
    const fitAll = command.type==="fit";
    const frameChange = (fitAll || command.type==="fill") && completedFrame.current!==command;
    const portraitFov = fitAll ? Math.max(52,360/Math.PI*Math.atan(.525/camera.aspect)) : 56;
    let aperture = portraitAngle ? portraitFov : 40;
    const flyBack = ((command.type === "return" && completedReturn.current !== command) || frameChange) && !reducedMotion;
    if (!flyBack && !playIntro && !command.building) camera.fov = aperture;
    camera.updateProjectionMatrix();

    const target = center.clone();
    const destination = overview.clone();
    if (portraitAngle) {
      target.z = fitAll ? 0 : 28;
      destination.set(0, 327, 160).add(target);
    }

    if (command.building) {
      const { position, width, depth, height, camera: framing } = command.building;
      const heading = framing.heading * Math.PI / 180;
      const front = new Vector3(Math.sin(heading), 0, Math.cos(heading));
      const halfFov = aperture * Math.PI / 360;
      // Keep the camera within this plot. On narrow screens widen the lens
      // instead of moving through the opposite block to fit the facade.
      const halfSpan = Math.max(height, (width + 2) / camera.aspect) * framing.margin / 2;
      const plotLimit = (command.building.id === "hq" ? 55 : 45) - depth / 2;
      const distance = Math.min(plotLimit, halfSpan / Math.tan(halfFov) + 2);
      aperture = Math.max(aperture, 360 / Math.PI * Math.atan(halfSpan / distance));
      target.set(position[0], height / 2, position[2]).addScaledVector(front, depth / 2);
      destination.copy(target).addScaledVector(front, distance);
    }

    if (entering || leaving) {
      const b = command.building;
      const normal = destination.clone().sub(target).normalize();
      const eye = target.clone();
      eye.y = threshold(b) + 1.65;
      const point = distance => eye.clone().addScaledVector(normal, distance);
      const inside = point(-5.9);
      const outside = point(b.id === "hq" ? 7.4 : 5.3);
      const wall = point(-11.25);
      wall.y -= .12;
      const lobbyFov = () => Math.min(102, Math.max(52, 360 / Math.PI * Math.atan(.54 / camera.aspect)));
      const coords = ({x,y,z}) => ({x,y,z});
      const finish = () => {
        if (commandRef.current !== command) return;
        completedEntry.current = command;
        camera.position.copy(entering ? inside : outside);
        orbit.target.copy(entering ? wall : eye);
        camera.fov = entering ? lobbyFov() : 49;
        door.current.open = 0;
        camera.lookAt(orbit.target);
        camera.updateProjectionMatrix();
        invalidate();
        onSettled();
      };
      orbit.enabled = false;
      // A browser toolbar or device rotation can resize the canvas mid-tour.
      if (entering && completedEntry.current === command) {
        camera.fov=lobbyFov();
        camera.updateProjectionMatrix();
        invalidate();
        return;
      }
      if (reducedMotion || completedEntry.current === command) {
        finish();
        return;
      }
      const facing = camera.quaternion.clone();
      const oriented = camera.clone();
      oriented.lookAt(wall);
      const turn = { progress: leaving ? 0 : 1 };
      const walk = gsap.timeline({
        onUpdate: () => {
          if (turn.progress < 1) camera.quaternion.slerpQuaternions(facing,oriented.quaternion,turn.progress);
          else camera.lookAt(orbit.target);
          camera.updateProjectionMatrix();
          invalidate();
        },
        onComplete: finish,
      });
      if (entering) {
        walk.to(camera, { fov: 49, duration: 1.4, ease: "power2.inOut" }, 0)
          .to(camera.position, { ...coords(outside), duration: 1.4, ease: "power2.inOut" }, 0)
          .to(orbit.target, { ...coords(eye), duration: 1.4, ease: "power2.inOut" }, 0)
          .to(door.current, { open: 1, duration: .8, ease: "power2.inOut" }, .85)
          .to(orbit.target, { ...coords(wall), duration: 1, ease: "power1.inOut" }, 1.4)
          .to(camera.position, { ...coords(inside), duration: 2.15, ease: "power1.inOut" }, 1.4)
          .to(camera, { fov: lobbyFov, duration: 2.15, ease: "power1.inOut" }, 1.4)
          .to(door.current, {open:0,duration:.63,ease:"power1.inOut"},2.92);
      } else {
        walk.to(turn, {progress:1, duration:.55, ease:"power1.inOut"},0)
          .to(door.current,{open:1,duration:.65,ease:"power1.inOut"},0)
          .to(camera.position, { ...coords(outside), duration: 1.75, ease: "power1.inOut" }, .55)
          .to(orbit.target, { ...coords(eye), duration: .75, ease: "power1.inOut" }, 1.55)
          .to(camera, { fov: 49, duration: 1.75, ease: "power1.inOut" }, .55)
          .to(door.current, { open: 0, duration: .55, ease: "power1.inOut" }, 1.75);
      }
      return () => walk.kill();
    }
    door.current.open = 0;

    const settle = () => {
      if (playIntro) finishedIntro.current=command;
      if (frameChange) completedFrame.current=command;
      camera.clearViewOffset();
      if (command.type === "return") completedReturn.current = command;
      camera.fov = aperture;
      camera.updateProjectionMatrix();
      camera.position.copy(destination);
      orbit.target.copy(target);
      if (!command.building) orbit.update();
      else camera.lookAt(target);
      camera.updateMatrixWorld(true);
      orbit.enabled = !command.building;
      invalidate();
      if (commandRef.current === command) onSettled();
    };

    const instant = reducedMotion || (!command.building && !playIntro && !flyBack);
    orbit.enabled = false;
    if (instant) {
      settle();
      return;
    }

    if(playIntro){
      return cityFlight({camera,orbit,size,invalidate,reverse:false,done:settle,
        hero:{position:camera.position.clone(),target:orbit.target.clone(),...offset},
        map:{position:destination,target,fov:aperture}});
    }

    const timeline = gsap.timeline({
      onUpdate: () => {
        if(offset.x || offset.y || camera.view?.enabled)
          camera.setViewOffset(size.width,size.height,offset.x,offset.y,size.width,size.height);
        else camera.updateProjectionMatrix();
        camera.lookAt(orbit.target);
        invalidate();
      },
      onComplete: settle,
    });

    if(frameChange){
      const options={duration:.78,ease:"power2.inOut"};
      timeline.to(camera,{...options,fov:aperture},0)
        .to(camera.position,{...options,x:destination.x,y:destination.y,z:destination.z},0)
        .to(orbit.target,{...options,x:target.x,y:target.y,z:target.z},0);
      return ()=>timeline.kill();
    }
    if(camera.view?.enabled) timeline.to(offset,{x:0,y:0,duration:1.2,ease:"power2.inOut"},0);
    if (command.building) {
      const approach = destination.clone().sub(target).normalize().multiplyScalar(6).add(destination);
      approach.y = Math.max(66, camera.position.y * .24);
      timeline
        .to(camera, { fov: aperture, duration: 1.18, ease: "power2.inOut" }, .82)
        .to(camera.position, { y: Math.max(approach.y, camera.position.y), duration: .32, ease: "power2.out" }, 0)
        .to(camera.position, { x: approach.x, y: approach.y, z: approach.z, duration: .9, ease: "power2.inOut" }, .32)
        .to(camera.position, { x: destination.x, y: destination.y, z: destination.z, duration: .78, ease: "power2.inOut" }, 1.22)
        .to(orbit.target, { x: target.x, y: target.y, z: target.z, duration: 2, ease: "power2.inOut" }, 0);
    } else if (flyBack) {
      // Rise above the roofs before sweeping south. Arc around north-facing
      // entrances so the camera never looks straight down through its target.
      const offset = camera.position.clone().sub(orbit.target);
      const arc = offset.z < 0 ? (orbit.target.x < 0 ? -1 : 1) * 55 : 0;
      const start = camera.position.clone();
      const sweep = { progress: 0 };
      timeline
        .to(camera.position, { y: destination.y, duration: 2, ease: "power1.inOut" }, 0)
        .to(sweep, {
          progress: 1, duration: 1.65, ease: "power2.inOut",
          onUpdate: () => {
            const t = sweep.progress;
            camera.position.x = start.x * (1 - t) + arc * Math.sin(Math.PI * t);
            camera.position.z = start.z + (destination.z - start.z) * t;
          },
        }, .35)
        .to(orbit.target, { x: target.x, y: target.y, z: target.z, duration: 2, ease: "power2.inOut" }, 0)
        .to(camera, { fov: aperture, duration: 2, ease: "power1.inOut" }, 0);
    }

    return () => timeline.kill();
  }, [camera, command, door, invalidate, onSettled, reducedMotion, width, height]);

  useLayoutEffect(()=>{
    if (command.type==="enter" && completedEntry.current===command) {
      camera.fov=Math.min(102,Math.max(52,360/Math.PI*Math.atan(.54/camera.aspect)));
      camera.updateProjectionMatrix();
      invalidate();
    }
  },[camera,command,invalidate,size.width,size.height]);

  return (
    <OrbitControls
      ref={controls}
      enableDamping
      screenSpacePanning={false}
      touches={size.width<size.height ? {ONE:TOUCH.PAN,TWO:TOUCH.DOLLY_ROTATE}
        : {ONE:TOUCH.ROTATE,TWO:TOUCH.DOLLY_PAN}}
      dampingFactor={.12}
      minDistance={60}
      maxDistance={600}
      maxPolarAngle={Math.PI * .475}
      minPolarAngle={Math.PI * .12}
      maxTargetRadius={170}
      minTargetRadius={0}
    />
  );
}

function CityLights({night}) {
  const dayMap = useEnvironment({ files: "/kloppenheim_06_puresky_1k.hdr" });
  const nightMap = useEnvironment({ files: "/shanghai_bund_1k.hdr" });
  const { gl } = useThree();
  const shadows = Math.min(gl.capabilities.maxTextureSize, window.matchMedia("(pointer: coarse)").matches ? 1024 : 2048);
  return (
    <>
      <fog attach="fog" args={[night ? "#142b4c" : "#b6cbd9", 455, 1060]} />
      <mesh frustumCulled={false}>
        <sphereGeometry args={[1200, 48, 24]} />
        <shaderMaterial side={BackSide} depthWrite={false}
          uniforms={{ nightSky: {value:night} }}
          vertexShader={`
            varying vec3 direction;
            void main() {
              direction = position;
              gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
            }
          `}
          fragmentShader={`
            uniform bool nightSky;
            varying vec3 direction;
            float hash(vec2 p) {
              vec3 p3 = fract(p.xyx * .1031);
              p3 += dot(p3,p3.yzx + 33.33);
              return fract((p3.x+p3.y)*p3.z);
            }
            float noise(vec2 p) {
              vec2 i=floor(p), f=fract(p);
              f=f*f*(3.-2.*f);
              return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
            }
            float clouds(vec2 uv) {
              float n=0., weight=.52;
              for(int i=0;i<6;i++){
                n += weight*noise(uv);
                uv=mat2(1.75,1.14,-1.14,1.75)*uv+7.3;
                weight*=.5;
              }
              return smoothstep(.48,.74,n);
            }
            void main() {
              vec3 ray=normalize(direction);
              float h=max(ray.y,0.);
              vec3 sky;
              if(nightSky) {
                sky=mix(vec3(.014,.036,.087),vec3(.001,.003,.017),smoothstep(0.,.42,h));
                vec2 grid=vec2(atan(ray.x,ray.z),asin(h))*155.;
                vec2 id=floor(grid);
                float intensity=hash(id);
                vec2 point=fract(grid)-.18-.64*vec2(hash(id+12.),hash(id+44.));
                float stars=(1.-smoothstep(.025,.103,length(point)))*step(.934,intensity);
                sky+=vec3(.78,.85,1.)*stars*smoothstep(.02,.14,h);
                float d=distance(ray,normalize(vec3(.43,.257,-1.)));
                float lunar=1.-smoothstep(.029,.0305,d);
                sky+=vec3(.3,.47,.86)*exp(-d*21.)+.06*exp(-d*6.);
                sky=mix(sky,vec3(1.7,1.82,2.)*(.76+.24*noise(ray.xy*220.)),lunar);
              } else {
                sky=mix(vec3(.55,.72,.98),vec3(.035,.23,.74),smoothstep(0.,.34,h));
                float d=distance(ray,normalize(vec3(-.42,.265,-1.)));
                float vapor=clouds(ray.xz/(h+.075)*1.9)*smoothstep(0.,.14,h);
                sky=mix(sky,vec3(1.34,1.33,1.29),vapor*.92);
                sky+=vec3(1.,.63,.18)*(1.4*exp(-d*14.)+4.*(1.-smoothstep(.034,.036,d)));
              }
              gl_FragColor=vec4(sky,1.);
            }
          `}
        />
      </mesh>
      <hemisphereLight args={night ? ["#9ebbef", "#585776", .54] : ["#cee5ff","#cdb997",1.02]} />
      <directionalLight
        position={night ? [172,103,-400] : [-168,106,-400]}
        color={night ? "#9dbaff" : "#ffe0af"}
        intensity={night ? .53 : 2.7}
        castShadow
        shadow-mapSize={[shadows, shadows]}
        shadow-camera-left={-245}
        shadow-camera-right={245}
        shadow-camera-top={245}
        shadow-camera-bottom={-245}
        shadow-camera-near={25}
        shadow-camera-far={850}
        shadow-normalBias={.22}
        shadow-bias={-.00012}
      />
      <Environment map={night ? nightMap : dayMap} background={false}
        environmentIntensity={night ? .135 : .53} backgroundIntensity={.79} />
    </>
  );
}

function ThemeLighting({night}) {
  const {scene, invalidate} = useThree();
  useLayoutEffect(() => {
    scene.traverse(object => {
      if (object.isPointLight && !object.userData.office) object.visible = night;
      const mat = object.material;
      if (!mat?.emissive || mat.emissive.getHex() === 0 || object.userData.signal) return;
      mat.userData.nightPower ??= mat.emissiveIntensity;
      mat.emissiveIntensity = night ? mat.userData.nightPower : 0;
    });
    invalidate();
  });
  return null;
}

function FirstFrame({ onReady }) {
  const reported = useRef(false);
  useFrame(() => {
    if (reported.current) return;
    reported.current = true;
    requestAnimationFrame(onReady);
  });
  return null;
}

export default function CityScene({ paused,facadeReady,area,route,openOffice,arrive,direction, onView, speech, speaking, topic, onTopic, looking, drive, night, command, selected, onSelect, onReady, onSettled, reducedMotion }) {
  const door = useRef({open:0});
  // Load workers during the approach and prepare the room before the door opens.
  useEffect(()=>{
    if(!selected)return;
    for(const role of [receptionist(selected.id),"designer","analyst","manager","editor"])
      useGLTF.preload("/staff/"+role+".glb");
    useTexture.preload("/askreativ-logo.webp");
    clients.forEach(c=>useTexture.preload(c.src));
  },[selected]);
  const inLobby = command.type === "enter" || command.type === "leave" || (command.type==="building" && facadeReady);
  return (
    <Canvas
      dpr={[1, window.matchMedia("(pointer: coarse)").matches ? 1 : 1.5]}
      shadows={{ type: PCFShadowMap }}
      frameloop={paused || (reducedMotion && !drive && !speaking) ? "demand" : "always"}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: startOfFlyover.toArray(), fov: 40, near: .5, far: 1800 }}
      aria-label="Interactive aerial map of nine Askreative City buildings"
    >
      <Suspense fallback={null}>
        <CityLights night={night} />
        <ThemeLighting night={night} />
        <CityGround />
        <PublicRealm night={night} />
        {inLobby && <Lobby office={area==="office"} openOffice={openOffice} atReception={area==="reception" && looking} speech={speech} building={command.building} topic={topic} onTopic={onTopic} reducedMotion={reducedMotion}/>}
        {looking && route && <OfficeWalk building={command.building} route={route} onArrive={arrive} reducedMotion={reducedMotion}/>}
        {looking && !route && <LookAround speaking={speaking} building={command.building} direction={area==="office"?null:direction} onView={onView} reducedMotion={reducedMotion}/>}
        <StreetLife closed={!!drive} night={night} reducedMotion={reducedMotion} />
        {buildings.map(({ data, Component }) => (
          <Component key={data.id} interior={looking && selected?.id===data.id} door={selected?.id === data.id ? door : null} selected={selected?.id === data.id} onSelect={inLobby && command.type!=="building" ? null : onSelect} />
        ))}
        {drive ? <DriveScene drive={drive} night={night}/> :
          <CameraRig door={door} command={command} reducedMotion={reducedMotion} onSettled={onSettled} />}
        {/* Recreate the render targets when leaving the facade-only depth pass. */}
        <EffectComposer key={selected ? "facade" : "city"} multisampling={drive ? 0 : 2}>
          {selected && <N8AO halfRes aoRadius={1.2} intensity={1.7} quality="low" />}
          <Bloom intensity={night ? .46 : .06} luminanceThreshold={1.05} mipmapBlur />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
        <FirstFrame onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
