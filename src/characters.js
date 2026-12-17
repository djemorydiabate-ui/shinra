import * as T from "three";
import { loadModel } from "./assets.js";

// Stylized semi-realistic MOBA look: stepped toon light, warm rim and
// readable high-contrast shapes. Geometry remains procedural fallback art.
function toon(color, options={}) {
  // Keep the material on Three.js built-in shader chunks for broad GPU support.
  // Custom GLSL injection can fail on older mobile graphics drivers.
  return new T.MeshToonMaterial({
    color,
    emissive:options.emissive ?? 0x000000,
    emissiveIntensity:options.emissiveIntensity ?? 0,
    ...options
  });
}
function part(parent,geometry,color,x,y,z,options={}) {
  const mesh=new T.Mesh(geometry,toon(color,options));
  mesh.position.set(x,y,z);
  mesh.castShadow=true;
  mesh.receiveShadow=true;
  parent.add(mesh);
  return mesh;
}
function joint(parent,x,y,z) {
  const g=new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}
function capsule(parent,color,r,length,x,y,z,options={}) {
  return part(parent,new T.CapsuleGeometry(r,length,6,14),color,x,y,z,options);
}
function humanoid(data) {
  const root=new T.Group();
  const body=joint(root,0,1,0);
  const head=joint(body,0,.91,0);
  const skin=data.skin ?? 0xc98d70;
  const dark=data.dark ?? 0x182033;
  const metal=data.metal ?? 0xc6d4e4;
  const cloth=data.color;
  const accent=data.energy;

  // Seven-head silhouette: broad shoulders, compact waist and clear boots.
  const chest=capsule(body,cloth,.285,.40,0,.29,0);
  chest.scale.set(1.20,1.02,.79);
  const abdomen=capsule(body,dark,.205,.24,0,-.045,0);
  abdomen.scale.set(1,.95,.8);
  const chestPlate=part(body,new T.SphereGeometry(.235,20,16),metal,0,.34,.175);
  chestPlate.scale.set(1.02,.82,.16);
  const chestInset=part(body,new T.SphereGeometry(.155,18,14),cloth,0,.34,.218);
  chestInset.scale.set(1,.82,.12);
  part(body,new T.OctahedronGeometry(.075,1),accent,0,.34,.25,{
    emissive:accent,emissiveIntensity:.75
  });

  // Neck, face, ears, eyes, brows and swept hair.
  capsule(body,skin,.105,.12,0,.66,0);
  const skull=part(head,new T.SphereGeometry(.235,28,22),skin,0,.07,0);
  skull.scale.set(.88,1.12,.84);
  for(const s of [-1,1]) {
    part(head,new T.SphereGeometry(.052,14,12),skin,s*.205,.035,-.005).scale.set(.7,1.15,.62);
    part(head,new T.SphereGeometry(.044,16,12),0xf5eddf,s*.086,.085,.192).scale.set(1.18,.66,.5);
    part(head,new T.SphereGeometry(.024,14,10),accent,s*.086,.085,.215,{
      emissive:accent,emissiveIntensity:.22
    });
    part(head,new T.SphereGeometry(.011,10,8),0x111827,s*.086,.085,.232);
    const brow=capsule(head,data.hair,.018,.075,s*.09,.145,.195);
    brow.rotation.z=s*.16;
  }
  part(head,new T.ConeGeometry(.035,.105,8),skin,0,.025,.225).rotation.x=Math.PI/2;
  part(head,new T.BoxGeometry(.075,.012,.018),0x6d3440,0,-.075,.202);
  const fringe=part(head,new T.SphereGeometry(.222,20,14),data.hair,0,.205,-.025);
  fringe.scale.set(1.02,.58,1.02);
  for(let i=0;i<11;i++) {
    const a=-1.25+i*.25;
    const lock=part(head,new T.ConeGeometry(.055,.34,9),data.hair,
      Math.sin(a)*.17,.23+Math.cos(i*1.7)*.035,Math.cos(a)*.12-.015);
    lock.rotation.z=-Math.sin(a)*.72;
    lock.rotation.x=Math.cos(a)*.48;
  }

  // Asymmetric signature pauldron and layered shoulder mantle.
  const pauldron=part(body,new T.SphereGeometry(.19,18,14),metal,-.37,.48,0);
  pauldron.scale.set(1.28,.82,1.05);
  const pauldronGlow=part(body,new T.TorusGeometry(.125,.018,8,18),accent,-.37,.49,.105,{
    emissive:accent,emissiveIntensity:.5
  });
  pauldronGlow.rotation.x=.15;
  const mantle=part(body,new T.ConeGeometry(.31,.43,7),cloth,.20,.27,-.18);
  mantle.rotation.x=-.16;
  mantle.rotation.z=-.18;

  // Belt, diagonal sash and readable waist details.
  const belt=part(body,new T.CylinderGeometry(.225,.235,.095,12),metal,0,.02,0);
  belt.rotation.y=.12;
  const buckle=part(body,new T.BoxGeometry(.105,.105,.035),accent,0,.02,.22,{
    emissive:accent,emissiveIntensity:.45
  });
  const sash=part(body,new T.BoxGeometry(.105,.56,.035),data.hair,.16,.28,.205);
  sash.rotation.z=-.28;

  const arms=[],legs=[];
  for(const s of [-1,1]) {
    const arm=joint(body,s*.36,.48,0);
    const elbow=joint(arm,0,-.30,0);
    capsule(arm,cloth,.105,.20,0,-.15,0);
    part(elbow,new T.SphereGeometry(.09,12,10),skin,0,-.30,0);
    capsule(elbow,dark,.082,.20,0,-.16,0);
    const glove=part(elbow,new T.SphereGeometry(.105,14,10),metal,0,-.31,.015);
    glove.scale.set(1,.82,1.15);
    for(let finger=0;finger<3;finger++) {
      capsule(elbow,skin,.018,.055,(finger-1)*.045,-.39,.085);
    }
    arms.push({arm,elbow});

    const leg=joint(body,s*.15,-.02,0);
    const knee=joint(leg,0,-.39,0);
    capsule(leg,dark,.135,.22,0,-.19,0);
    part(knee,new T.SphereGeometry(.105,14,10),cloth,0,-.02,0);
    capsule(knee,metal,.105,.23,0,-.17,0);
    const boot=part(knee,new T.SphereGeometry(.13,14,10),dark,0,-.35,.055);
    boot.scale.set(.9,.65,1.45);
    part(knee,new T.BoxGeometry(.19,.07,.08),accent,0,-.30,.13,{
      emissive:accent,emissiveIntensity:.25
    });
    legs.push({leg,knee});
  }

  // Back scarf / short cape: silhouette marker, not a box primitive.
  for(const s of [-1,1]) {
    const tail=capsule(body,data.hair,.065,.52,s*.13,.43,-.25);
    tail.rotation.z=s*.72;
    tail.rotation.x=-.25;
  }
  const crest=part(head,new T.ConeGeometry(.075,.23,7),accent,0,.39,-.02,{
    emissive:accent,emissiveIntensity:.65
  });
  crest.rotation.z=-.35;

  return {root,body,head,arms,legs};
}
export const skinNames=["AZUR","RUBIS","ÉMERAUDE","AMÉTHYSTE","OR","ARGENT","ONYX","ROSE NÉBULEUSE","GLACE","LAVE","ÉCLIPSE","AUBE","CRISTAL","DRAGON","PHÉNIX","OCÉAN","ORAGE","FORÊT","SABLE","COSMOS","VENIN","CORAIL","LUNE","SOLEIL","FANTÔME","IMPÉRIAL","NÉON","CENDRE","PRISME","ÉTERNEL"];
const extraSkins=[
    {color:1526403,hair:10214655,energy:3522559,metal:9161192},
    {color:9052203,hair:2561057,energy:16738127,metal:14852256},
    {color:1534794,hair:13955744,energy:6419878,metal:12052158},
    {color:5585794,hair:15255039,energy:11898111,metal:12825062},
    {color:9990186,hair:16770721,energy:16761659,metal:16768908},
    {color:6846601,hair:15922682,energy:12179701,metal:14476782},
    {color:1514279,hair:7831700,energy:5234908,metal:5859191},
    {color:9522032,hair:16761308,energy:16744378,metal:15775442},
    {color:5079974,hair:15793407,energy:10284287,metal:12183799},
    {color:8204317,hair:16761195,energy:16733227,metal:14060372},
    {color:2565707,hair:11904744,energy:7890905,metal:9668799},
    {color:11828290,hair:16773045,energy:16765803,metal:16770734},
    {color:5602460,hair:15071231,energy:9165055,metal:13756658},
    {color:2317416,hair:9234919,energy:3462865,metal:10144458},
    {color:9318942,hair:16765034,energy:16738856,metal:16759408},
    {color:1527414,hair:10283263,energy:2395099,metal:11000302},
    {color:3952003,hair:12835071,energy:6986751,metal:10467557},
    {color:2644027,hair:12838820,energy:6936204,metal:10472617},
    {color:8872507,hair:15913120,energy:12945997,metal:14204046},
    {color:2435944,hair:12109567,energy:9272575,metal:10201055},
    {color:4549420,hair:13301130,energy:10217035,metal:12112011},
    {color:10181460,hair:16762805,energy:16751499,metal:15119528},
    {color:4541571,hair:14804479,energy:10332415,metal:11910373},
    {color:10116386,hair:16773020,energy:16758062,metal:16767115},
    {color:3159107,hair:12173520,energy:9149098,metal:8227229},
    {color:8080162,hair:16767392,energy:15114828,metal:14069117},
    {color:482419,hair:9566975,energy:2285823,metal:8903144},
    {color:5592154,hair:14869218,energy:10921648,metal:12105922},
    {color:5127304,hair:16763135,energy:15697151,metal:12953563},
    {color:2506341,hair:15728639,energy:7536592,metal:11787233}
];
export function applySkin(f,variant=0) {
  const original={
    color:f.data.baseColor??f.data.color,
    hair:f.data.baseHair??f.data.hair,
    energy:f.data.baseEnergy??f.data.energy,
    metal:f.data.baseMetal??f.data.metal
  };
  const palette=variant===0 ? original : extraSkins[(variant-1)%extraSkins.length];
  Object.assign(f.data,palette);
  if(f.rig?.root) f.group.remove(f.rig.root);
  f.rig=humanoid(f.data);
  f.group.add(f.rig.root);
}

export function createFighter(scene,data,x) {
  data.baseColor=data.color; data.baseHair=data.hair; data.baseEnergy=data.energy; data.baseMetal=data.metal;

  const group=new T.Group();
  scene.add(group);
  group.position.x=x;
  const rig=humanoid(data);
  group.add(rig.root);
  return {
    group,data,rig,hp:100,chakra:65,state:"idle",remaining:0,duration:0,
    vy:0,velocity:new T.Vector3(),direction:new T.Vector3(1,0,0),
    combo:0,comboTimer:0,cooldown:{special:0,ultimate:0,dodge:0},
    blocking:false,invulnerable:0,attack:null,phase:0,mixer:null,clips:{},
    action:null,aiTimer:0,locked:true
  };
}
export async function upgradeFighter(f) {
  const gltf=await loadModel(f.data.model);
  if(!gltf || !gltf.animations.length) return;
  const model=gltf.scene,box=new T.Box3().setFromObject(model);
  const size=box.getSize(new T.Vector3());
  if(size.y<=0) return;
  const scale=2.3/size.y;
  model.scale.multiplyScalar(scale);
  model.position.y-=box.min.y*scale;
  model.traverse(m=>{
    if(m.isMesh) {
      m.castShadow=true;
      m.receiveShadow=true;
      if(m.material) {
        const mats=Array.isArray(m.material)?m.material:[m.material];
        for(const mat of mats) {
          if("roughness" in mat) mat.roughness=Math.max(.48,mat.roughness);
          if("metalness" in mat) mat.metalness=Math.min(.55,mat.metalness);
        }
      }
    }
  });
  f.group.add(model);
  f.rig.root.visible=false;
  f.mixer=new T.AnimationMixer(model);
  for(const clip of gltf.animations)
    f.clips[clip.name.toLowerCase()]=f.mixer.clipAction(clip);
}
