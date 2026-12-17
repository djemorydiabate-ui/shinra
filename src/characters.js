import * as T from "three";
import { loadModel } from "./assets.js";

function part(parent, geometry, color, x, y, z) {
  const material = new T.MeshToonMaterial({color});
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function joint(parent, x, y, z) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

function humanoid(data) {
  const root = new T.Group();
  const body = joint(root, 0, 1, 0);
  const head = joint(body, 0, .88, 0);

  const skin = 0xe8b38e;
  const dark = 0x192035;

  const torso = part(
    body,
    new T.CapsuleGeometry(.31, .38, 6, 12),
    data.color, 0, .33, 0
  );

  torso.scale.z = .72;

  part(body, new T.CylinderGeometry(.33,.30,.14,16),
    dark, 0,.04,0).scale.z = .74;

  part(body, new T.TorusGeometry(.26,.075,8,20),
    dark, 0,.65,0).rotation.x = Math.PI/2;

  const face = part(
    head, new T.SphereGeometry(.255,20,16),
    skin,0,.05,0
  );

  face.scale.set(.9,1.12,.88);

  for (const s of [-1,1]) {
    const eye = part(head,
      new T.SphereGeometry(.038,10,8),
      0xffffff,s*.091,.074,.199);

    eye.scale.set(1.3,.65,.5);

    part(head,new T.SphereGeometry(.021,10,8),
      0x142b48,s*.091,.075,.219);

    const brow = part(head,
      new T.CapsuleGeometry(.009,.08,3,6),
      data.hair,s*.095,.127,.20);

    brow.rotation.z = Math.PI/2 + s*.23;
  }

  part(head,new T.SphereGeometry(.251,18,12),
    data.hair,0,.18,-.055);

  for(let i=0;i<15;i++) {
    const a = i*Math.PI*2/15;
    const hair = part(head,
      new T.ConeGeometry(.088,.29,7),
      data.hair,
      Math.sin(a)*.17,
      .31+Math.sin(i*4)*.035,
      Math.cos(a)*.16-.03);

    hair.rotation.z = -Math.sin(a)*.65;
    hair.rotation.x = Math.cos(a)*.58;
  }

  const arms = [];
  const legs = [];

  for(const s of [-1,1]) {
    const arm = joint(body,s*.355,.56,0);
    const elbow = joint(arm,0,-.34,0);

    part(arm,new T.CapsuleGeometry(.112,.20,5,10),
      data.color,0,-.17,0);

    part(elbow,new T.CapsuleGeometry(.087,.19,5,10),
      dark,0,-.16,0);

    part(elbow,new T.SphereGeometry(.105,12,8),
      skin,0,-.35,0);

    arm.rotation.z = s*.12;
    arms.push({arm,elbow});

    const leg = joint(body,s*.165,0,0);
    const knee = joint(leg,0,-.45,0);

    part(leg,new T.CapsuleGeometry(.143,.24,5,10),
      dark,0,-.22,0);

    part(knee,new T.CapsuleGeometry(.111,.24,5,10),
      0x26334a,0,-.21,0);

    const foot = part(knee,
      new T.SphereGeometry(.135,12,8),
      0x141826,0,-.44,.065);

    foot.scale.set(.88,.66,1.5);

    legs.push({leg,knee});
  }

  return {root,body,head,arms,legs};
}

export function createFighter(scene,data,x) {
  const group = new T.Group();
  scene.add(group);
  group.position.x = x;

  const rig = humanoid(data);
  group.add(rig.root);

  const fighter = {
    group, data, rig,
    hp:100, chakra:65,
    state:"idle",
    remaining:0, duration:0,
    vy:0,
    velocity:new T.Vector3(),
    direction:new T.Vector3(1,0,0),
    combo:0, comboTimer:0,
    cooldown:{special:0,ultimate:0,dodge:0},
    blocking:false,
    invulnerable:0,
    attack:null,
    phase:0,
    mixer:null,
    clips:{},
    action:null,
    aiTimer:0,
    locked:true
  };

  return fighter;
}

export async function upgradeFighter(f) {
  const gltf = await loadModel(f.data.model);
  if (!gltf || !gltf.animations.length) return;

  const model = gltf.scene;
  const box = new T.Box3().setFromObject(model);
  const size = box.getSize(new T.Vector3());

  if(size.y <= 0) return;

  const scale = 2.3/size.y;
  model.scale.multiplyScalar(scale);
  model.position.y -= box.min.y*scale;

  model.traverse(m=>{
    if(m.isMesh) {
      m.castShadow=true;
      m.receiveShadow=true;
    }
  });

  f.group.add(model);
  f.rig.root.visible = false;

  f.mixer = new T.AnimationMixer(model);

  for(const clip of gltf.animations) {
    f.clips[clip.name.toLowerCase()] =
      f.mixer.clipAction(clip);
  }
}
