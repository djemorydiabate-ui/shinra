import * as T from "three";

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.geometry = new T.IcosahedronGeometry(1,0);
    this.materials = new Map();
    this.limit = 140;
  }

  material(color) {
    if(!this.materials.has(color)) {
      this.materials.set(color,
        new T.MeshBasicMaterial({
          color,
          blending:T.AdditiveBlending,
          transparent:true,
          depthWrite:false
        })
      );
    }
    return this.materials.get(color);
  }

  burst(position,color,count=18,power=1) {
    for(let i=0;i<count && this.items.length<this.limit;i++) {
      const m = new T.Mesh(
        this.geometry,this.material(color)
      );

      m.position.copy(position);

      const v = new T.Vector3(
        Math.random()-.5,
        Math.random()-.25,
        Math.random()-.5
      ).multiplyScalar(8*power);

      const life = .18+Math.random()*.4;

      this.scene.add(m);
      this.items.push({m,v,life,size:.12*power});
    }
  }

  update(dt) {
    for(let i=this.items.length-1;i>=0;i--) {
      const p=this.items[i];
      p.life-=dt;
      p.m.position.addScaledVector(p.v,dt);
      p.v.y-=5*dt;
      p.m.scale.setScalar(Math.max(0,p.size*p.life*2));

      if(p.life<=0) {
        this.scene.remove(p.m);
        this.items.splice(i,1);
      }
    }
  }

  clear() {
    for(const p of this.items) this.scene.remove(p.m);
    this.items.length=0;
  }
}
