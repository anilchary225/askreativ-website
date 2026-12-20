import { useEffect, useMemo } from "react";
import { BufferGeometry, CanvasTexture, DoubleSide, Float32BufferAttribute, RepeatWrapping, SRGBColorSpace } from "three";
import Foliage from "./Foliage";
import { BoxBatch, seedGenerator } from "./Geometry";

const centers = [-130, 0, 130];
const corridors = [-195, -65, 65, 195];

function roadLayout() {
  const plots = [];
  const paving = [];
  const verge = [];
  const curbLight = [];
  const curbDark = [];
  const paint = [];
  const iron = [];
  const turnPaint = [];
  const trunks = [];
  const canopy = [];
  const palms = [];
  const lamps = [];
  const distant = [];
  const skyline = [];
  const rng = seedGenerator(24683);

  const tree = (x, z, size) => {
    trunks.push([x, size * .31, z, .32, size * .62, .32]);
    canopy.push([x, size * .66, z, size * .8, size * .72, size * .74, rng() * Math.PI]);
  };

  for (const x of centers) for (const z of centers) {
    plots.push([x, -.08, z, 100, .16, 100]);
    paving.push([x, .011, z, 57, .022, 69]);
    for (const offset of [-39, 39]) {
      for (const step of [-41,-31,-22,-13,0,12,22,32,41]) {
        if (z === 0 && step === 0 && x * offset < 0) continue;
        if ((x > 0 ? offset > 0 : offset < 0) && step === (z > 0 ? 32 : -31)) continue;
        tree(x + offset + rng() * 3, z + step, 5 + rng() * 2.5);
      }
    }
  }

  for (const axis of ["x", "z"]) {
    function box(target, cross, along, width, length, elevation, thickness = .025) {
      target.push(axis === "x"
        ? [cross, elevation, along, width, thickness, length]
        : [along, elevation, cross, length, thickness, width]);
    }

    for (const lane of corridors) for (const block of centers) {
      box(verge, lane, block, 3, 98, .055, .11);
      for (let offset = -42; offset <= 42; offset += 12) {
        const x = axis === "x" ? lane : block + offset;
        const z = axis === "x" ? block + offset : lane;
        trunks.push([x, 2.8, z, .27, 5.6, .27]);
        palms.push([x, 5.95, z, 3.2, 1.1, 3.2, rng() * Math.PI]);
      }
      for (const sign of [-1, 1]) {
        box(paving, lane + sign * 13, block, 4, 100, .05, .1);
        box(verge, lane + sign * 10.25, block, 1.5, 100, .047, .094);
        box(curbLight, lane + sign * 9.54, block, .18, 97, .075, .15);
        box(paint, lane + sign * 9.24, block, .15, 88, .009, .012);
        box(paint, lane + sign * 1.72, block, .15, 88, .009, .012);
        for (let offset = -41; offset <= 41; offset += 7.5) {
          box(paint, lane + sign * 5.2, block + offset, .15, 3, .009, .012);
        }
        for (const offset of [-37.5, -12.5, 12.5, 37.5]) {
          box(iron, lane + sign * 9.02, block + offset, .32, .62, .008, .014);
          const x = axis === "x" ? lane + sign * 10.3 : block + offset;
          const z = axis === "x" ? block + offset : lane + sign * 10.3;
          lamps.push([x, 4.5, z, .16, 9, .16]);
          lamps.push([x, 8.95, z, axis === "x" ? 1.5 : .25, .13, axis === "x" ? .25 : 1.5]);
        }
      }
    }

    for (const road of corridors) for (const junction of corridors) {
      for (const direction of [-1, 1]) {
        const crossing = junction + direction * 13.2;
        if (Math.abs(crossing) > 208.5) continue;
        for (const laneSide of [-1, 1]) {
          for (let stripe = 0; stripe < 8; stripe++) {
            box(paint, road + laneSide * (1.78 + stripe), crossing, .5, 4, .009, .012);
          }
          box(paint, road + laneSide * 5.4, junction + direction * 17, 7.65, .30, .009, .012);
          if (direction === laneSide && Math.abs(junction + direction * 27) < 209) {
            const cross = road + laneSide * 7.2;
            const along = junction + direction * 27;
            turnPaint.push(axis === "x"
              ? [cross, along, direction > 0 ? Math.PI : 0]
              : [along, cross, direction > 0 ? -Math.PI / 2 : Math.PI / 2]);
          }
          for (let kerb = 0; kerb < 7; kerb++) {
            box(kerb % 2 === 0 ? curbDark : curbLight, road + laneSide * 9.54, junction + direction * (17 + kerb * .7), .18, .7, .075, .15);
          }
        }
      }
    }
  }

  for (let index = 0; index < 850; index++) {
    const x = (rng() - .5) * 640;
    const z = (rng() - .5) * 640;
    if (Math.max(Math.abs(x), Math.abs(z)) < 216) continue;
    tree(x, z, 7 + rng() * 8);
    if (index % 4 === 0 && Math.max(Math.abs(x), Math.abs(z)) > 262) {
      const height = 10 + rng() * 43;
      const width=10+rng()*12, depth=9+rng()*12;
      distant.push([x,height/2-.3,z,width,height,depth]);
      for(let floor=3;floor<height-1;floor+=3.6) {
        for(const sign of [-1,1]) {
          if(rng()<.6) skyline.push([x,floor,z+sign*(depth/2+.05),width*.83,.72,.12]);
          if(rng()<.6) skyline.push([x+sign*(width/2+.05),floor,z,.12,.72,depth*.84]);
        }
      }
    }
  }

  return { plots, paving, verge, curbLight, curbDark, paint, iron, turnPaint, trunks, canopy, palms, lamps, distant, skyline };
}

const layout = roadLayout();

function asphaltTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  const random = seedGenerator(6872);
  const image = context.createImageData(128, 128);
  for (let i = 0; i < image.data.length; i += 4) {
    const shade = 68 + random() * 25;
    image.data.set([shade, shade - 1, shade - 3, 255], i);
  }
  context.putImageData(image, 0, 0);
  const map = new CanvasTexture(canvas);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.repeat.set(63, 63);
  map.colorSpace = SRGBColorSpace;
  return map;
}

function paverSurface() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  const random = seedGenerator(8251);
  context.fillStyle = "#877f70";
  context.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const tone = Math.round(152 + 20 * random());
    context.fillStyle = `rgb(${tone + 9},${tone + 3},${tone - 7})`;
    context.fillRect(x * 32 + .55, y * 32 + .55, 31, 31);
  }
  const map = new CanvasTexture(canvas);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function pavingGeometry() {
  const vertices = [];
  const uv = [];
  for (const [x, y, z, width, height, depth] of layout.paving) {
    const left = x - width / 2, right = x + width / 2;
    const north = z - depth / 2, south = z + depth / 2;
    for (const [px, pz] of [[left, north], [left, south], [right, north], [right, north], [left, south], [right, south]]) {
      vertices.push(px, y + height / 2 + .002, pz);
      uv.push(px / 1.2, pz / 1.2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  return geometry;
}

function arrowsGeometry() {
  const vertices = [];
  const outline = [[-.11, -2], [.11, -2], [.11, .55], [-.11, -2], [.11, .55], [-.11, .55],
    [-.48, .5], [.48, .5], [0, 2]];
  for (const [x, z, rotation] of layout.turnPaint) {
    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);
    for (const [px, pz] of outline) {
      vertices.push(x + px * cos + pz * sin, .012, z - px * sin + pz * cos);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export default function CityGround() {
  const asphalt = useMemo(asphaltTexture, []);
  const pavers = useMemo(paverSurface, []);
  const paving = useMemo(pavingGeometry, []);
  const arrows = useMemo(arrowsGeometry, []);
  useEffect(() => () => {
    asphalt.dispose();
    pavers.dispose();
    paving.dispose();
    arrows.dispose();
  }, [asphalt, pavers, paving, arrows]);

  return (
    <group>
      <mesh position-y={-.32} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[1800, 1800]} />
        <meshStandardMaterial color="#6d7655" roughness={.97} />
      </mesh>
      <mesh position-y={-.024} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[420, 420]} />
        <meshStandardMaterial map={asphalt} roughness={.3} metalness={.32} />
      </mesh>
      <BoxBatch boxes={layout.plots} color="#85916b" />
      <BoxBatch boxes={layout.paving} color="#a9a291" />
      <mesh geometry={paving} receiveShadow>
        <meshStandardMaterial map={pavers} roughness={.93} />
      </mesh>
      <BoxBatch boxes={layout.verge} color="#75875d" />
      <BoxBatch boxes={layout.paint} color="#e4d9bb" />
      <mesh geometry={arrows} receiveShadow>
        <meshStandardMaterial color="#e4d9bb" side={DoubleSide} />
      </mesh>
      <BoxBatch boxes={layout.curbLight} color="#d7d0bd" />
      <BoxBatch boxes={layout.curbDark} color="#464a4a" />
      <BoxBatch boxes={layout.iron} color="#4e514d" />
      <BoxBatch boxes={layout.trunks} color="#776646" />
      {[0,1,2,3].map(seed=><Foliage key={seed} rows={layout.canopy.filter((_,i)=>i%4===seed)} seed={seed}/>)}
      <Foliage rows={layout.palms} palm />
      <BoxBatch boxes={layout.lamps} color="#949488" />
      <BoxBatch boxes={layout.distant} color="#35435a" casts />
      <BoxBatch boxes={layout.skyline} color="#d9b991" material={{emissive:"#fac697",emissiveIntensity:.54}}/>
    </group>
  );
}
