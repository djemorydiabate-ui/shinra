import * as T from "three";
import {sound} from "./audio.js";

const moves={
  light:{
    duration:.29,impact:.11,damage:6,
    range:1.8,push:2.5
  },
  heavy:{
    duration:.62,impact:.29,damage:15,
    range:2.15,push:9
  },
  special:{
    duration:.62,impact:.25,damage:18,
    cost:25,cd:2.5
  },
  ultimate:{
    duration:1.25,impact:.68,damage:36,
    cost:75,cd:10
  }
};

export class Combat {
  constructor(scene,effects) {
    this.scene=scene;
    this.fx=effects;
    this.shots=[];
    this.shake=0;
    this.cinematic=0;
    this.projectileGeo=new T.SphereGeometry(1,16,12);
  }

  state(f,name,duration) {
    f.state=name;
    f.duration=duration;
    f.remaining=duration;
  }

  attack(f,type) {
    const m=moves[type];

    if(!m || f.remaining>0) return;
    if(f.chakra<(m.cost||0)) return;
    if(f.cooldown[type]>0) return;

    f.chakra-=m.cost||0;

    if(m.cd) f.cooldown[type]=m.cd;

    if(type==="light") {
      f.combo=f.comboTimer>0 ? f.combo%3+1:1;
      f.comboTimer=.78;
    }

    this.state(f,
      type==="light" && f.combo>1 ? "combo":type,
      m.duration
    );

    f.attack={
      type,
      fired:false,
      direction:f.direction.clone()
    };

    f.blocking=false;

    if(type==="ultimate") {
      this.cinematic=1.4;
      this.onUltimate?.(f);
      this.fx.burst(
        f.group.position.clone().add(new T.Vector3(0,1,0)),
        f.data.energy,45,1.5
      );
    }

    sound(type);
  }

  damage(target,source,amount,push,direction) {
    if(target.invulnerable>0 || target.hp<=0) return;

    const blocked=target.blocking &&
      target.direction.dot(direction)<-.15;

    const damage=blocked ? amount*.15:amount;

    target.hp=Math.max(0,target.hp-damage);
    target.chakra=Math.min(100,target.chakra+damage*.35);

    target.velocity.addScaledVector(
      direction,blocked ? push*.16:push
    );

    const p=target.group.position.clone();
    p.y+=1.2;

    this.fx.burst(p,
      blocked ? 0x88ddff:source.data.energy,
      blocked ? 9:24
    );

    sound(blocked ? "block":"hit");

    if(!blocked) {
      target.attack=null;
      this.state(target,"hit",amount>=15 ? .35:.20);
      this.shake=amount>=15 ? .23:.09;
    }
  }

  impact(f,enemy) {
    const a=f.attack;
    if(!a || a.fired) return;

    const m=moves[a.type];

    if(f.duration-f.remaining<m.impact) return;
    a.fired=true;

    if(a.type==="special" || a.type==="ultimate") {
      const ultimate=a.type==="ultimate";
      const radius=ultimate ? 1.05:.34;

      const mesh=new T.Mesh(
        this.projectileGeo,
        this.fx.material(f.data.energy)
      );

      mesh.scale.setScalar(radius);
      mesh.position.copy(f.group.position);
      mesh.position.y+=1.18;
      mesh.position.addScaledVector(a.direction,.72);
      this.scene.add(mesh);

      this.shots.push({
        mesh,owner:f,target:enemy,
        direction:a.direction,
        speed:ultimate ? 17:12,
        damage:m.damage,
        radius,life:2.3,ultimate,
        trail:0
      });

      return;
    }

    const delta=enemy.group.position.clone()
      .sub(f.group.position);

    const height=Math.abs(delta.y);
    delta.y=0;

    if(delta.length()<=m.range &&
       height<1.25 &&
       delta.normalize().dot(a.direction)>.25) {

      const bonus=a.type==="light" && f.combo===3 ? 4:0;

      this.damage(enemy,f,m.damage+bonus,
        m.push+bonus,a.direction);
    }
  }

  updateFighter(f,enemy,input,dt) {
    const p=f.group.position;

    f.remaining=Math.max(0,f.remaining-dt);
    f.comboTimer=Math.max(0,f.comboTimer-dt);
    f.invulnerable=Math.max(0,f.invulnerable-dt);

    for(const k in f.cooldown)
      f.cooldown[k]=Math.max(0,f.cooldown[k]-dt);

    f.chakra=Math.min(100,f.chakra+4*dt);

    if(input.lock) f.locked=!f.locked;

    const movement=new T.Vector3(
      input.x||0,0,input.z||0
    );

    if(movement.length()>1) movement.normalize();

    if(f.remaining<=0) {
      f.attack=null;
      f.blocking=!!input.block && p.y<=.01;

      const facing=enemy.group.position.clone().sub(p);
      facing.y=0;

      if(!f.locked && movement.lengthSq()>.01) {
        facing.copy(movement);
      }

      if(facing.lengthSq()>.001)
        f.direction.copy(facing.normalize());

      f.group.rotation.y=Math.atan2(
        f.direction.x,f.direction.z
      );

      if(f.blocking) {
        f.state="block";
      } else {
        f.state=p.y>.01 ? "jump":
          movement.lengthSq()>.01 ? "run":"idle";

        p.addScaledVector(movement,5.3*dt);

        if(input.jump && p.y<=.01) {
          f.vy=8;
          f.state="jump";
          sound("jump");
        }

        if(input.dodge && f.cooldown.dodge<=0) {
          const dir=movement.lengthSq()>.01 ?
            movement.normalize():
            f.direction.clone().negate();

          f.velocity.copy(dir).multiplyScalar(19);
          f.invulnerable=.27;
          f.cooldown.dodge=.85;
          this.state(f,"dodge",.28);
          sound("dodge");
        } else if(input.ultimate) {
          this.attack(f,"ultimate");
        } else if(input.special) {
          this.attack(f,"special");
        } else if(input.heavy) {
          this.attack(f,"heavy");
        } else if(input.light) {
          this.attack(f,"light");
        }
      }
    }

    this.impact(f,enemy);

    f.vy-=21*dt;
    p.y+=f.vy*dt;

    if(p.y<0) {
      p.y=0;
      f.vy=0;
    }

    p.addScaledVector(f.velocity,dt);
    f.velocity.multiplyScalar(Math.exp(-7*dt));

    this.limit(f);
  }

  limit(f) {
    const p=f.group.position;
    const r=Math.hypot(p.x,p.z);

    if(r>10.3) {
      p.x*=10.3/r;
      p.z*=10.3/r;
    }
  }

  separate(a,b) {
    const delta=b.group.position.clone()
      .sub(a.group.position);

    if(Math.abs(delta.y)>1.4) return;

    delta.y=0;
    const d=delta.length();

    if(d<.86) {
      if(d<.0001) delta.set(1,0,0);
      else delta.normalize();

      const correction=(.86-d)/2;

      a.group.position.addScaledVector(delta,-correction);
      b.group.position.addScaledVector(delta,correction);

      this.limit(a);
      this.limit(b);
    }
  }

  updateShots(dt) {
    for(let i=this.shots.length-1;i>=0;i--) {
      const s=this.shots[i];

      s.mesh.position.addScaledVector(
        s.direction,s.speed*dt
      );

      s.life-=dt;
      s.trail-=dt;

      if(s.trail<=0) {
        this.fx.burst(s.mesh.position,
          s.owner.data.energy,s.ultimate ? 5:2,.35);
        s.trail=.035;
      }

      const center=s.target.group.position.clone();
      center.y+=1.1;

      const hit=s.mesh.position.distanceTo(center)
        <s.radius+.52;

      if(hit || s.life<=0) {
        if(hit) {
          this.damage(s.target,s.owner,s.damage,
            s.ultimate ? 19:8,s.direction);

          this.fx.burst(s.mesh.position,
            s.owner.data.energy,
            s.ultimate ? 60:25,
            s.ultimate ? 2:1);
        }

        this.scene.remove(s.mesh);
        this.shots.splice(i,1);
      }
    }

    this.shake=Math.max(0,this.shake-dt);
  }

  clear() {
    for(const shot of this.shots)
      this.scene.remove(shot.mesh);

    this.shots.length=0;
    this.cinematic=0;
    this.shake=0;
  }
}

export function computer(f,enemy,dt) {
  f.aiTimer-=dt;

  const delta=enemy.group.position.clone()
    .sub(f.group.position);

  delta.y=0;

  const distance=delta.length();
  delta.normalize();

  const input={x:0,z:0};

  if(distance>1.48) {
    input.x=delta.x*.80;
    input.z=delta.z*.80;
  }

  if(f.aiTimer<=0 && f.remaining<=0) {
    f.aiTimer=.25+Math.random()*.43;

    const r=Math.random();

    if(f.chakra>=75 &&
       f.cooldown.ultimate<=0 && r<.17) {
      input.ultimate=true;
    } else if(distance>2.5 &&
              f.chakra>=25 && r<.40) {
      input.special=true;
    } else if(distance<2.1) {
      if(r<.15) input.dodge=true;
      else if(r<.34) f.guardTime=.42;
      else if(r<.60) input.heavy=true;
      else input.light=true;
    }
  }

  if(f.guardTime>0) {
    f.guardTime-=dt;
    input.block=true;
  }

  return input;
}
