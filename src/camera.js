import * as T from "three";

export class FightCamera {
  constructor(camera) {
    this.camera=camera;
    this.angle=.28;
    this.target=new T.Vector3();
  }

  update(a,b,combat,dt) {
    const p=a.group.position;
    const q=b.group.position;

    this.target.copy(p).lerp(q,.5);
    this.target.y+=1.05;

    const distance=p.distanceTo(q);

    const vertical=T.MathUtils.degToRad(
      this.camera.fov
    );

    const horizontal=2*Math.atan(
      Math.tan(vertical/2)*this.camera.aspect
    );

    let radius=Math.max(
      5.4,
      (distance*.5+1.65)/
        Math.tan(Math.min(vertical,horizontal)*.5)
    );

    const axis=Math.atan2(
      q.x-p.x,q.z-p.z
    )-Math.PI/2;

    const difference=Math.atan2(
      Math.sin(axis-this.angle),
      Math.cos(axis-this.angle)
    );

    this.angle+=difference*(1-Math.exp(-2.7*dt));

    let height=2.4+radius*.19;

    if(combat.cinematic>0) {
      radius*=.88;
      height*=.76;
      this.angle+=dt*.68;
    }

    const desired=new T.Vector3(
      this.target.x+Math.sin(this.angle)*radius,
      this.target.y+height,
      this.target.z+Math.cos(this.angle)*radius
    );

    this.camera.position.lerp(
      desired,1-Math.exp(-7*dt)
    );

    if(combat.shake>0) {
      this.camera.position.x+=
        (Math.random()-.5)*combat.shake;
      this.camera.position.y+=
        (Math.random()-.5)*combat.shake;
    }

    this.camera.lookAt(this.target);
  }

  convert(input) {
    const x=input.x||0;
    const z=input.z||0;

    input.x=x*Math.cos(this.angle)+z*Math.sin(this.angle);
    input.z=-x*Math.sin(this.angle)+z*Math.cos(this.angle);

    return input;
  }
}
