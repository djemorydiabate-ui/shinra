import * as T from "three";

export function createArena(scene) {
  const sun = new T.DirectionalLight(0xffefce,2.6);
  sun.position.set(8,18,7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024,1024);

  Object.assign(sun.shadow.camera,{
    left:-18,right:18,top:18,bottom:-18,
    near:.1,far:60
  });

  sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun);

  const ambient = new T.HemisphereLight(
    0xcbeaff,0x655848,1.7
  );

  scene.add(ambient);

  const ground = new T.Mesh(
    new T.CircleGeometry(35,96),
    new T.MeshStandardMaterial({
      color:0x91a272,
      roughness:1
    })
  );

  ground.rotation.x = -Math.PI/2;
  ground.receiveShadow = true;
  scene.add(ground);

  const stage = new T.Mesh(
    new T.CircleGeometry(11,96),
    new T.MeshStandardMaterial({
      color:0xb4a58a,
      roughness:.96
    })
  );

  stage.rotation.x = -Math.PI/2;
  stage.position.y = .012;
  stage.receiveShadow = true;
  scene.add(stage);

  for(const radius of [3,7,10.5]) {
    const ring = new T.Mesh(
      new T.RingGeometry(radius,radius+.07,96),
      new T.MeshBasicMaterial({
        color:0x807358,
        side:T.DoubleSide
      })
    );

    ring.rotation.x = -Math.PI/2;
    ring.position.y = .022;
    scene.add(ring);
  }

  const dummy = new T.Object3D();

  function instances(geometry,color,count,setup) {
    const mesh = new T.InstancedMesh(
      geometry,
      new T.MeshStandardMaterial({color}),
      count
    );

    for(let i=0;i<count;i++) {
      dummy.position.set(0,0,0);
      dummy.scale.set(1,1,1);
      dummy.rotation.set(0,0,0);
      setup(dummy,i);
      dummy.updateMatrix();
      mesh.setMatrixAt(i,dummy.matrix);
    }

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }

  const trees = Array.from({length:55},(_,i)=>{
    const a = i*2.39996;
    const r = 14+Math.random()*13;
    return {
      x:Math.cos(a)*r,
      z:Math.sin(a)*r,
      h:3+Math.random()*4
    };
  });

  instances(
    new T.CylinderGeometry(.19,.34,1,8),
    0x64452e,trees.length,(o,i)=>{
      const t=trees[i];
      o.position.set(t.x,t.h/2,t.z);
      o.scale.y=t.h;
    }
  );

  const leaves = instances(
    new T.IcosahedronGeometry(1,1),
    0x347844,trees.length*3,(o,i)=>{
      const t=trees[Math.floor(i/3)];
      o.position.set(
        t.x+Math.sin(i*7),
        t.h+Math.sin(i),
        t.z+Math.cos(i*7)
      );
      o.scale.set(2.1,1.7,2.1);
    }
  );

  instances(
    new T.DodecahedronGeometry(1,0),
    0x758080,42,(o,i)=>{
      const a=i*2.4;
      const r=12+Math.random()*7;
      o.position.set(Math.cos(a)*r,.3,Math.sin(a)*r);
      o.scale.set(1.4,.6+Math.random(),1.3);
      o.rotation.y=i;
    }
  );

  for(let i=0;i<5;i++) {
    const house = new T.Group();

    const wall = new T.Mesh(
      new T.CylinderGeometry(2,2.2,4,8),
      new T.MeshStandardMaterial({color:0xe0c395})
    );

    wall.position.y=2;
    house.add(wall);

    const roof = new T.Mesh(
      new T.ConeGeometry(3,2,8),
      new T.MeshStandardMaterial({color:0x743b34})
    );

    roof.position.y=5;
    house.add(roof);

    house.position.set((i-2)*5,0,-19);
    scene.add(house);
  }

  function setTheme(theme) {
    const night = theme === "night";
    const color = night ? 0x121d42:0x8dcefa;

    scene.background = new T.Color(color);
    scene.fog = new T.Fog(color,18,48);
    sun.intensity = night ? .75:2.6;
    ambient.intensity = night ? .95:1.7;
    sun.color.setHex(night ? 0x829bff:0xffefce);
  }

  setTheme("day");

  return {setTheme,sun,leaves};
}
