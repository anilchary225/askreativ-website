import { useLayoutEffect, useMemo, useRef } from "react";
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Object3D, Color } from "three";
import { seedGenerator } from "./Geometry";

function crownGeometry(palm, seed) {
  const rng = seedGenerator(seed);
  const vertices = [], colors = [];
  const color = new Color();
  function triangle(a,b,c,brightness) {
    vertices.push(...a,...b,...c);
    color.set(palm?"#649449":["#598238","#78914a","#497546","#829b51"][seed%4]).multiplyScalar(brightness);
    for(let i=0;i<3;i++) colors.push(color.r,color.g,color.b);
  }
  if(palm) {
    for(let n=0;n<15;n++) {
      const a=n*2.4;
      const length=.61+rng()*.32;
      const rise=.56+rng()*.8;
      const point=(t,w)=>[
        length*t*Math.cos(a)-w*Math.sin(a),
        -.35+rise*2*t-(rise+.53)*t*t,
        length*t*Math.sin(a)+w*Math.cos(a)
      ];
      for(let i=0;i<12;i++){
        const t=i/12, width=.104*Math.sin(Math.PI*(t+.05));
        for(const sign of [-1,1]) {
          const tip=point(t+.11,width*sign);
          tip[1]-=.17;
          triangle(point(t,0),point(t+.09,0),tip,.68+rng()*.6);
        }
      }
    }
  } else {
    for(let cluster=0;cluster<16;cluster++) {
      const a=cluster*2.4, radius=rng()*.47;
      const cx=radius*Math.cos(a),cz=radius*Math.sin(a);
      const cy=.23-radius*.66+rng()*.21;
      for(let leaf=0;leaf<24;leaf++) {
        const angle=rng()*Math.PI*2;
        const x=cx+(rng()-.5)*.38,z=cz+(rng()-.5)*.38,y=cy+(rng()-.5)*.42;
        const dx=.13*Math.cos(angle),dz=.13*Math.sin(angle);
        const tone=.58+rng()*.72+y*.47;
        triangle([x-dx,y-.06,z-dz],[x+dx,y-.06,z+dz],[x-dz,y+.14,z+dx],tone);
        triangle([x-dx,y-.06,z-dz],[x+dx,y-.06,z+dz],[x+dz,y+.11,z-dx],tone);
      }
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute("position",new Float32BufferAttribute(vertices,3));
  geo.setAttribute("color",new Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  return geo;
}

export default function Foliage({rows, palm=false, seed=1}) {
  const mesh=useRef(null);
  const geometry=useMemo(()=>crownGeometry(palm,seed),[palm,seed]);
  useLayoutEffect(()=>{
    const pose=new Object3D();
    rows.forEach(([x,y,z,w,h,d,r],i)=>{
      pose.position.set(x,y,z);
      pose.scale.set(w,h,d);
      pose.rotation.set(0,r,0);
      pose.updateMatrix();
      mesh.current.setMatrixAt(i,pose.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate=true;
    mesh.current.computeBoundingSphere();
  },[rows]);
  return <instancedMesh ref={mesh} args={[geometry,undefined,rows.length]} castShadow receiveShadow>
    <meshStandardMaterial vertexColors side={DoubleSide} roughness={.8} emissive="#0d1b09"/>
  </instancedMesh>;
}
