import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { writeFile } from "node:fs/promises";

globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};

const scene = new T.Scene();
const animations = [];
const material = new T.MeshStandardMaterial({ vertexColors:true, roughness:.46, metalness:.16 });
const lamp = new T.MeshBasicMaterial({vertexColors:true});
const rubber = "#151822", silver = "#adb7c0", windshield = "#284057";
const pi = Math.PI;

function group(name,parent=scene,position=[0,0,0]) {
  const root = new T.Group();
  root.name = name;
  root.position.set(...position);
  parent.add(root);
  return root;
}

function meshBuilder(parent,name,finish=material) {
  const shapes = [];
  function add(geometry, color, pos, rot=[0,0,0]) {
    const geo = geometry.index ? geometry.toNonIndexed() : geometry;
    geo.deleteAttribute("uv");
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));
    geo.translate(...pos);
    const rgb = new T.Color(color);
    const colors = [];
    for(let i=0;i<geo.attributes.position.count;i++) colors.push(rgb.r,rgb.g,rgb.b);
    geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    shapes.push(geo);
  }
  return {
    oval(pos,size,color,rotation) {
      add(new T.SphereGeometry(1,10,7).scale(...size),color,pos,rotation);
    },
    tube(pos,top,bottom,height,color,rotation) {
      add(new T.CylinderGeometry(top,bottom,height,12),color,pos,rotation);
    },
    // Cross-sections describe the bodywork, front to rear along Z.
    body(sections,color) {
      const vertices=[];
      for(const [z,w,low,high] of sections) {
        for(const [x,y] of [[-w*.88,low],[-w,low+.09],[-w,high-.09],[-w*.85,high],[w*.85,high],[w,high-.09],[w,low+.09],[w*.88,low]]) {
          vertices.push(x,y,z);
        }
      }
      const indices=[];
      for(let row=0;row<sections.length-1;row++) for(let j=0;j<8;j++){
        const a=row*8+j,b=row*8+(j+1)%8;
        indices.push(a,a+8,b,b,a+8,b+8);
      }
      const last=(sections.length-1)*8;
      for(let i=1;i<7;i++) indices.push(0,i,i+1,last,last+i+1,last+i);
      const geometry=new T.BufferGeometry();
      geometry.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      add(geometry,color,[0,0,0]);
    },
    finish() {
      const mesh=new T.Mesh(mergeGeometries(shapes),finish);
      mesh.name=name;
      parent.add(mesh);
    }
  };
}

function rotationTrack(node,angles) {
  const times=angles.map((_,i)=>i/(angles.length-1));
  const quats=angles.flatMap(a=>new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),a).toArray());
  return new T.QuaternionKeyframeTrack(node.name+".quaternion",times,quats);
}

function vehicle(name,paint,index) {
  const root=group(name);
  const body=meshBuilder(root,name+"Body");
  const lights=meshBuilder(root,name+"Lights",lamp);
  const bus=name==="Bus", bike=index>=7;
  const length=bus?6:bike?.91:2.12+index*.04;
  const width=name==="Sprint"?.96:bus?1.25:bike?.26:.89;
  const radius=bus?.47:bike?.275:.325;
  if(name==="Sprint") {
    body.body([[-2.24,.91,.19,.74],[-2.04,.99,.13,.91],[-1.4,1,.12,.94],
      [-.5,.94,.13,.85],[.7,.96,.13,.79],[1.45,1,.14,.82],[2.22,.87,.16,.52]],paint);
    body.body([[-1.88,.76,.69,.89],[-.68,.79,.79,1.29],[.22,.75,.76,1.27],[1.34,.82,.58,.79]],"#132634");
    body.body([[-.81,.7,1.12,1.29],[.27,.69,1.09,1.29]],paint);
    body.body([[-2.26,.85,.16,.48],[-2,.89,.12,.44]],rubber);
    body.body([[-2.18,.99,1,1.19],[-1.95,.96,.99,1.18]],rubber);
    body.body([[-2.269,.85,.53,.73],[-2.21,.86,.51,.71]],"#260f17");
    for(const side of [-1,1]){
      body.tube([side*.57,.94,-2.04],.037,.046,.27,rubber);
      body.tube([side*.69,.31,-2.26],.105,.1,.15,silver,[pi/2,0,0]);
      body.tube([side*.69,.31,-2.34],.079,.08,.02,rubber,[pi/2,0,0]);
      body.oval([side*.99,.92,.48],[.15,.061,.104],paint);
      body.oval([side*.96,.23,0],[.066,.086,1.13],rubber);
      lights.oval([side*.59,.64,-2.28],[.239,.047,.036],"#ff1606");
      lights.oval([side*.67,.61,2.05],[.16,.055,.18],"#fff9df");
    }
  } else if(bike) {
    body.oval([0,.58,-.1],[.25,.25,.65],paint);
    body.oval([0,.72,-.22],[.23,.095,.44],rubber);
    body.tube([0,.62,.49],.07,.055,.79,silver,[-.24,0,0]);
    body.oval([0,.86,.44],[.23,.21,.18],paint);
    body.oval([0,1.05,-.08],[.22,.37,.145],index===7?"#c9893f":"#526484",[.19,0,0]);
    body.oval([0,1.52,.02],[.152,.17,.16],rubber);
    body.oval([0,1.53,.123],[.137,.08,.079],silver);
    for(const side of [-1,1]) {
      body.oval([.185*side,1.12,.18],[.063,.26,.064],paint,[-1.03,0,0]);
      body.oval([.19*side,.66,.04],[.09,.26,.09],rubber,[-.97,0,0]);
      body.oval([.2*side,.43,.19],[.075,.22,.07],rubber);
    }
    lights.oval([0,.92,.615],[.113,.08,.034],"#fffbce");
    lights.oval([0,.63,-.75],[.1,.048,.04],"#ff2112");
  } else {
    const w=width,l=length,top=bus?3.1:1.43+index%3*.12;
    body.body([[-l,w*.93,.31,.92],[-l+.24,w,.26,1.05],[l-.42,w,.26,.94],[l,w*.91,.32,.8]],paint);
    const rear=bus?-5.92:-1.86;
    const nose=bus?5.92:1.23;
    body.body([[rear,w*.91,.85,bus?2.99:1.08],[rear+.55,w*.91,.87,top],[nose-.66,w*.91,.87,top],[nose,w*.89,.75,bus?2.87:1.02]],windshield);
    body.body([[rear+.48,w*.81,top-.08,top+.1],[nose-.61,w*.81,top-.08,top+.1]],paint);
    for(const sign of [-1,1]) {
      for(let i=0;i<(bus?10:1);i++) body.tube([sign*w*.91,(top+.89)/2,bus?-5+i*1.12:-.31],.046,.05,top-.88,paint);
      body.oval([sign*w,1.06,bus?5.77:.77],[.132,.074,.094],paint);
      lights.oval([sign*w*.67,.66,l],[.185,.083,.033],"#fffee3");
      lights.oval([sign*w*.68,.73,-l],[.176,.086,.03],"#ff2112");
    }
    if(bus) body.body([[-5.96,1.24,.77,1.44],[5.96,1.24,.77,1.44]],paint);
  }
  body.finish(); lights.finish();
  const tracks=[];
  for(const sign of [-1,1]){
    const axle=group(name+(sign>0?"Front":"Rear"),root,[0,radius,sign*length*(bus?.62:.68)]);
    const wheel=meshBuilder(axle,axle.name+"Tyres");
    for(const side of bike?[0]:[-1,1]) {
      const x=side*(width-.05);
      wheel.tube([x,0,0],radius,radius,.19,rubber,[0,0,pi/2]);
      wheel.tube([x,0,0],radius*.62,radius*.62,.2,silver,[0,0,pi/2]);
      wheel.oval([x,radius*.32,0],[.104,.031,.058],rubber);
    }
    wheel.finish();
    tracks.push(rotationTrack(axle,[0,pi/2,pi,pi*1.5,pi*2]));
  }
  animations.push(new T.AnimationClip(name,1,tracks));
}

["#d3dae2","#4d8cbe","#c24437","#c99145","#49616f","#979a91","#2d8b9e","#ce7347","#397fc2"].forEach((color,i)=>
  vehicle(["Pearl","Azure","Red","Gold","Slate","Silver","Bus","Scooter","Bike"][i],color,i));

vehicle("Sprint","#ff4c0a",0);

for(let i=0;i<4;i++){
  const name="Employee"+i;
  const root=group(name);
  const skin=["#b97b54","#875738","#cc9366","#9c6b4e"][i];
  const shirt=["#bd7751","#d6e3ee","#559397","#8768a2"][i];
  const torso=meshBuilder(root,name+"Torso");
  torso.oval([0,1.16,0],[.218,.343,.135],shirt);
  torso.oval([0,.943,0],[.181,.134,.122],rubber);
  torso.tube([0,1.485,0],.069,.079,.135,skin);
  torso.oval([0,1.625,0],[.102,.143,.113],skin);
  torso.oval([0,1.681,-.026],[.109,.108,.111],"#241c1c");
  torso.oval([0,1.618,.108],[.021,.029,.022],skin);
  if(i%2) torso.oval([0,1.54,-.105],[.115,.16,.056],rubber);
  torso.finish();
  const tracks=[];
  for(const side of [-1,1]){
    const leg=group(name+"Hip"+(side+1),root,[side*.096,.918,0]);
    const thigh=meshBuilder(leg,leg.name+"Thigh");
    thigh.tube([0,-.203,0],.092,.067,.436,"#29334a");
    thigh.finish();
    const knee=group(name+"Knee"+(side+1),leg,[0,-.406,0]);
    const calf=meshBuilder(knee,knee.name+"Calf");
    calf.tube([0,-.209,0],.067,.048,.45,"#29334a");
    calf.oval([0,-.449,.055],[.073,.061,.141],rubber);
    calf.finish();
    const arm=group(name+"Arm"+(side+1),root,[side*.211,1.385,0]);
    const sleeve=meshBuilder(arm,arm.name+"Sleeve");
    sleeve.tube([0,-.14,0],.068,.05,.31,shirt);
    sleeve.tube([0,-.406,.055],.05,.039,.27,skin,[-.39,0,0]);
    sleeve.oval([0,-.56,.117],[.046,.077,.043],skin);
    sleeve.finish();
    tracks.push(rotationTrack(leg,[-.41,0,.41,0,-.41].map(a=>a*side)),
      rotationTrack(knee,side>0?[.04,.09,.2,.76,.04]:[.2,.76,.04,.09,.2]),
      rotationTrack(arm,[.36,0,-.36,0,.36].map(a=>a*side)));
  }
  animations.push(new T.AnimationClip(name,1,tracks));
}
// Seated staff have a separate armature so their hands can reach the keyboard.
for(let i=0;i<4;i++){
  const name="Operator"+i, root=group(name);
  const skin=["#b47853","#864b34","#bb815d","#8a5137"][i];
  const shirt=["#458b91","#f1dfcd","#6a83ae","#ba7054"][i];
  const hair="#201923", pants="#212a3d";
  const torso=meshBuilder(root,name+"Torso");
  torso.oval([0,.79,0],[.21,.32,.132],shirt, [.1,0,0]);
  torso.oval([0,.556,0],[.19,.119,.13],pants);
  torso.tube([0,1.09,.045],.066,.07,.148,skin);
  for(const side of [-1,1]){
    torso.tube([side*.095,.538,.185],.079,.105,.39,pants,[pi/2,0,0]);
    torso.tube([side*.095,.308,.402],.077,.052,.46,pants,[-.08,0,0]);
    torso.oval([side*.095,.058,.474],[.076,.055,.14],hair);
    torso.oval([side*.179,.992,.046],[.105,.1,.092],shirt);
    torso.tube([side*.216,.906,.085],.076,.052,.315,shirt,[-.38,0,0]);
    torso.oval([side*.216,.778,.139],[.054,.057,.056],skin);
    torso.tube([side*.06,1.018,.141],.011,.012,.128,"#ece9e2",[0,0,-side*.63]);
  }
  torso.finish();
  const head=group(name+"Head",root,[0,1.13,.053]);
  const face=meshBuilder(head,name+"Face");
  face.oval([0,.115,0],[.103,.142,.11],skin);
  face.oval([0,.165,-.026],[.111,.109,.116],hair);
  face.oval([0,.099,.106],[.016,.022,.017],skin);
  face.oval([0,.056,.097],[.027,.004,.006],"#804636");
  if (i%2) {
    face.oval([0,.04,-.105],[.126,.17,.079],hair);
    face.oval([0,.181,-.116],[.078,.076,.086],hair);
  }
  for(const side of [-1,1]){
    face.oval([side*.04,.127,.099],[.009,.006,.006],hair);
    face.oval([side*.04,.148,.096],[.022,.004,.006],hair);
    face.oval([side*.096,.102,-.009],[.017,.031,.022],skin);
    if(i===2||i===1)face.oval([side*.043,.123,.105],[.04,.024,.005],"#343748");
    const arm=group(name+"Wrist"+(side+1),root,[side*.216,.778,.139]);
    const forearm=meshBuilder(arm,arm.name+"Hand");
    forearm.tube([0,.025,.124],.035,.049,.254,skin,[1.37,0,0]);
    forearm.oval([0,.052,.286],[.046,.026,.071],skin);
    forearm.finish();
  }
  face.finish();
}

const binary=await new GLTFExporter().parseAsync(scene,{binary:true,animations});
await writeFile(new URL("../public/district.glb",import.meta.url),new Uint8Array(binary));
