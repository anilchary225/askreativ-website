import { cityDirectory } from "./buildings/catalog";

export const gates = cityDirectory.map(({name,position:[x,,z],yaw,accent}) => {
  const angle=yaw*Math.PI/180;
  return { name, accent, angle, x:x+Math.sin(angle)*60, z:(z===-10?0:z)+Math.cos(angle)*60 };
});

export function createDrive() {
  return { x:-39,z:60,yaw:Math.PI/2,speed:0,roll:0,keys:new Set(),visited:new Set(),last:"",notice:0 };
}

// The four boulevards in each direction have 3 m medians ending 16 m before junctions.
const distance = v => Math.abs(Math.abs(Math.abs(v)-130)-65);
function asphalt(x,z) {
  const a=distance(x), b=distance(z);
  return Math.max(Math.abs(x),Math.abs(z))<204 && Math.min(a,b)<9.35 &&
    !(a<1.55 && b>15.9) && !(b<1.55 && a>15.9) &&
    !(Math.abs(a-10.42)<.23 && Math.abs(b-10.42)<.23);
}

function clear(x,z,s,c) {
  for(const side of [-1.03,0,1.03]) for(const end of [-2.34,-1.17,0,1.17,2.34]) {
    if(!asphalt(x+s*end+c*side,z+c*end-s*side)) return false;
  }
  return true;
}

export function advance(car,delta) {
  const down=k=>Number(car.keys.has(k));
  const input=down("up")-down("down");
  const steering=down("right")-down("left");
  car.notice=Math.max(0,car.notice-delta);
  for(let remaining=Math.min(delta,.2);remaining>0;remaining-=1/90) {
    const dt=Math.min(remaining,1/90);
    if(input) car.speed+=input*dt*(input*car.speed<0?19:9);
    else car.speed=Math.sign(car.speed)*Math.max(0,Math.abs(car.speed)-5*dt);
    car.speed=Math.max(-8,Math.min(28,car.speed));
    const turn=steering*Math.max(-1.85,Math.min(1.85,car.speed*.245));
    const yaw=car.yaw-turn*dt;
    const s=Math.sin(yaw), c=Math.cos(yaw);
    const x=car.x+s*car.speed*dt,z=car.z+c*car.speed*dt;
    if(!clear(x,z,s,c)) {
      car.speed=0;
      break;
    }
    Object.assign(car,{x,z,yaw,roll:car.roll+car.speed*dt/.325});
  }
  for(const gate of gates) {
    if(!car.visited.has(gate) && Math.hypot(car.x-gate.x,car.z-gate.z)<4.5) {
      car.visited.add(gate);
      car.last=gate.name;
      car.notice=2.5;
    }
  }
}
