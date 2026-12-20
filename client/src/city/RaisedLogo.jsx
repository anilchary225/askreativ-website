import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import { BufferGeometry, DoubleSide, Float32BufferAttribute, SRGBColorSpace } from "three";

// Trace the alpha boundary, including interior cutouts, into a strip of side
// faces. Keep the front at native resolution for fine lettering.
function edgeGeometry(image, width, height, depth) {
  const canvas=document.createElement("canvas");
  const w=canvas.width=384, h=canvas.height=Math.round(w*height/width);
  const ctx=canvas.getContext("2d");
  ctx.drawImage(image,1,1,w-2,h-2);
  const pixels=ctx.getImageData(0,0,w,h).data;
  const solid=i=>pixels[i*4+3]>=90;
  const positions=[];
  function edge(x1,y1,x2,y2){
    const ax=((x1-.5)/(w-2)-.5)*width, ay=(.5-(y1-.5)/(h-2))*height;
    const bx=((x2-.5)/(w-2)-.5)*width, by=(.5-(y2-.5)/(h-2))*height;
    positions.push(ax,ay,0, bx,by,0, bx,by,depth, ax,ay,0, bx,by,depth, ax,ay,depth);
  }
  for(let y=0;y<h-1;y++) for(let x=0;x<w-1;x++){
    const i=y*w+x;
    const a=solid(i), b=solid(i+1), c=solid(i+w+1), d=solid(i+w);
    if(a===b && b===c && c===d) continue;
    const points=[];
    if(a!==b) points.push(x+.5,y);
    if(b!==c) points.push(x+1,y+.5);
    if(c!==d) points.push(x+.5,y+1);
    if(d!==a) points.push(x,y+.5);
    edge(...points);
    if(points.length===8) edge(...points.slice(4));
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new Float32BufferAttribute(positions,3));
  geometry.computeVertexNormals();
  return geometry;
}

// A narrow light rim separates the dark lettering from dark office walls.
function addRim(shader){
  shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>",`
    vec4 face = texture2D(map, vMapUv);
    vec2 stepUV = min(fwidth(vMapUv) * .9, 5.0 / vec2(textureSize(map, 0)));
    float rim = max(
      max(texture2D(map,vMapUv+vec2(stepUV.x,0.)).a,texture2D(map,vMapUv-vec2(stepUV.x,0.)).a),
      max(texture2D(map,vMapUv+vec2(0.,stepUV.y)).a,texture2D(map,vMapUv-vec2(0.,stepUV.y)).a)
    );
    float ink = smoothstep(.12,.78,face.a);
    diffuseColor = vec4(mix(vec3(.84,.89,.96),face.rgb,ink), max(face.a,.78*rim));
  `);
}

export default function RaisedLogo({src,maxWidth,maxHeight,depth=.048}){
  const map=useTexture(src);
  map.colorSpace=SRGBColorSpace;
  map.anisotropy=4;
  const ratio=map.image.width/map.image.height;
  const width=Math.min(maxWidth,maxHeight*ratio), height=width/ratio;
  const edges=useMemo(()=>edgeGeometry(map.image,width,height,depth),[map,width,height,depth]);
  return <group>
    <mesh position={[.012,-.018,-.002]}>
      <planeGeometry args={[width,height]}/>
      <meshBasicMaterial map={map} color="black" transparent opacity={.45} depthWrite={false} alphaTest={.05}/>
    </mesh>
    <mesh geometry={edges}>
      <meshStandardMaterial color="#becad4" metalness={.58} roughness={.31} side={DoubleSide}/>
    </mesh>
    <mesh position-z={depth}>
      <planeGeometry args={[width,height]}/>
      <meshBasicMaterial map={map} onBeforeCompile={addRim} transparent alphaTest={.12} toneMapped={false}/>
    </mesh>
  </group>;
}
