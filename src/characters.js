import * as T from "three";
import { loadModel } from "./assets.js";

function part(parent, geometry, color, x, y, z, material={}) {
  const mesh = new T.Mesh(geometry,new T.MeshToonMaterial({color,...material}));
  mesh.position.set(x,y,z);
  mesh.castShadow=true;
  mesh.receiveShadow=true;
  parent.add(mesh);
  return mesh;
}
function joint(parent,x,y,z) {
  const g=new T.Group(); g.position.set(x,y,z); parent.add(g); return g;
}
function capsule(parent,color,r,length,x,y,z) {
  return part(parent,new T.CapsuleGeometry(r,length,6,12),color,x,y,z);
}
function humanoid(data) {
  const root=new T.Group(), body=joint(root,0,1,0), head=joint(body,0,.91,0);
  const skin=0xd99c78, ink=0x171b2b, cloth=data.color;
  // Athletic torso, layered uniform and waist armor.
  const chest=capsule(body,cloth,.29,.43,0,.29,0); chest.scale.set(1.12,1,.76);
  const abdomen=capsule(body,0x26334a,.235,.20,0,-.02,0); abdomen.scale.z=.78;
  const collar=part(body,new T.TorusGeometry(.235,.055,9,24),data.hair,0,.57,0);
  collar.rotation.x=Math.PI/2;
  const sash=part(body,new T.BoxGeometry(.52,.105,.39),data.hair,0,.02,0);
  sash.rotation.z=-.12;
  // Neck and sculpted head.
  capsule(body,skin,.105,.10,0,.66,0);
  const skull=part(head,new T.SphereGeometry(.235,28,22),skin,0,.07,0);
  skull.scale.set(.88,1.12,.84);
  for(const s of [-1,1]) {
    part(head,new T.SphereGeometry(.052,14,12),skin,s*.205,.035,-.005).scale.set(.7,1.15,.62);
    part(head,new T.SphereGeometry(.041,16,12),0xf4eee2,s*.086,.085,.192).scale.set(1.18,.66,.5);
    part(head,new T.SphereGeometry(.022,14,10),0x17253b,s*.086,.085,.213);
    const brow=capsule(head,data.hair,.018,.075,s*.09,.145,.195);
    brow.rotation.z=s*.16;
  }
  // Nose, mouth and jaw details give the face readable features.
  part(head,new T.ConeGeometry(.035,.105,8),skin,0,.025,.225).rotation.x=Math.PI/2;
  part(head,new T.BoxGeometry(.075,.012,.018),0x6d3440,0,-.075,.202);
  const fringe=part(head,new T.SphereGeometry(.222,20,14),data.hair,0,.205,-.025);
  fringe.scale.set(1.02,.58,1.02);
  // Distinct swept hair locks rather than block-shaped hair.
  for(let i=0;i<11;i++) {
    const a=-1.25+i*.25;
    const lock=part(head,new T.ConeGeometry(.055,.34,9),data.hair,
      Math.sin(a)*.17,.23+Math.cos(i*1.7)*.035,Math.cos(a)*.12-.015);
    lock.rotation.z=-Math.sin(a)*.72;
    lock.rotation.x=Math.cos(a)*.48;
  }
  // Shoulder guards, articulated arms, gloves and boots.
  const arms=[],legs=[];
  for(const s of [-1,1]) {
    const shoulder=part(body,new T.SphereGeometry(.16,16,12),data.hair,s*.34,.49,0);
    shoulder.scale.set(1.12,.78,.9);
    const arm=joint(body,s*.36,.48,0), elbow=joint(arm,0,-.30,0);
    capsule(arm,cloth,.105,.20,0,-.15,0);
    part(elbow,new T.SphereGeometry(.09,12,10),skin,0,-.30,0);
    capsule(elbow,ink,.082,.20,0,-.16,0);
    const glove=part(elbow,new T.SphereGeometry(.105,14,10),data.hair,0,-.31,.015);
    glove.scale.set(1,.82,1.15);
    arms.push({arm,elbow});
    const leg=joint(body,s*.15,-.02,0),knee=joint(leg,0,-.39,0);
    capsule(leg,ink,.135,.22,0,-.19,0);
    part(knee,new T.SphereGeometry(.105,14,10),cloth,0,-.02,0);
    capsule(knee,0x303b50,.105,.23,0,-.17,0);
    const boot=part(knee,new T.SphereGeometry(.13,14,10),ink,0,-.35,.055);
    boot.scale.set(.9,.65,1.45);
    legs.push({leg,knee});
  }
  // Long scarf tails and small energy crest.
  for(const s of [-1,1]) {
    const tail=capsule(body,data.hair,.055,.48,s*.10,.43,-.25);
    tail.rotation.z=s*.72; tail.rotation.x=-.25;
  }
  return {root,body,head,arms,legs};
}
export function createFighter(scene,data,x) {
  const group=new T.Group(); scene.add(group); group.position.x=x;
  const rig=humanoid(data); group.add(rig.root);
  return {group,data,rig,hp:100,chakra:65,state:"idle",remaining:0,duration:0,
    vy:0,velocity:new T.Vector3(),direction:new T.Vector3(1,0,0),
    combo:0,comboTimer:0,cooldown:{special:0,ultimate:0,dodge:0},
    blocking:false,invulnerable:0,attack:null,phase:0,mixer:null,clips:{},
    action:null,aiTimer:0,locked:true};
}
export async function upgradeFighter(f) {
  const gltf=await loadModel(f.data.model);
  if(!gltf || !gltf.animations.length) return;
  const model=gltf.scene,box=new T.Box3().setFromObject(model);
  const size=box.getSize(new T.Vector3()); if(size.y<=0) return;
  const scale=2.3/size.y; model.scale.multiplyScalar(scale);
  model.position.y-=box.min.y*scale;
  model.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});
  f.group.add(model); f.rig.root.visible=false;
  f.mixer=new T.AnimationMixer(model);
  for(const clip of gltf.animations) f.clips[clip.name.toLowerCase()]=f.mixer.clipAction(clip);
}
