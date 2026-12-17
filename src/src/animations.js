import * as T from "three";

export function animateFighter(f,dt) {
  f.phase += dt;

  if(f.mixer) {
    const action = f.clips[f.state] ||
      f.clips.idle ||
      Object.values(f.clips)[0];

    if(action && action !== f.action) {
      f.action?.fadeOut(.1);
      action.reset().fadeIn(.1).play();
      f.action = action;
    }

    f.mixer.update(dt);
    return;
  }

  const {body,head,arms,legs} = f.rig;
  const t = f.phase;
  const progress = f.duration
    ? 1-f.remaining/f.duration : 0;

  const strike = Math.sin(
    Math.PI*T.MathUtils.clamp(progress,0,1)
  );

  body.position.y = 1+Math.sin(t*3)*.018;
  body.rotation.set(0,0,0);
  head.rotation.set(0,0,0);

  for(let i=0;i<2;i++) {
    const s = i ? 1:-1;

    arms[i].arm.rotation.set(-.32,0,s*.18);
    arms[i].elbow.rotation.x = -.75;

    legs[i].leg.rotation.set(.05,0,s*.07);
    legs[i].knee.rotation.x = .12;
  }

  switch(f.state) {
    case "run":
    case "strafe":
      body.rotation.x = .20;
      body.position.y += Math.abs(Math.sin(t*12))*.06;

      for(let i=0;i<2;i++) {
        const swing = Math.sin(t*13+i*Math.PI);
        arms[i].arm.rotation.x = swing*.9;
        legs[i].leg.rotation.x = -swing*.85;
        legs[i].knee.rotation.x = Math.max(0,swing)*.8;
      }
      break;

    case "light":
    case "combo": {
      const i = f.combo%2;
      arms[i].arm.rotation.x = -.45-strike*1.28;
      arms[i].elbow.rotation.x = -.75+strike*.75;
      body.rotation.y = strike*(i ? -.55:.55);
      body.rotation.x = strike*.22;
      break;
    }

    case "heavy":
      legs[1].leg.rotation.x = -strike*1.65;
      body.rotation.x = -strike*.32;
      body.rotation.y = strike*.5;
      break;

    case "block":
      for(const a of arms) {
        a.arm.rotation.x = -.85;
        a.elbow.rotation.x = -1.75;
      }
      body.position.y -= .12;
      break;

    case "jump":
      legs[0].leg.rotation.x = -.9;
      legs[0].knee.rotation.x = 1.1;
      arms[1].arm.rotation.x = -2;
      break;

    case "dodge":
      body.rotation.x = .7;
      body.position.y -= .24;
      break;

    case "hit":
      body.rotation.x = -.45*strike;
      head.rotation.x = -.25;
      break;

    case "special":
    case "ultimate":
      for(const a of arms) {
        a.arm.rotation.x = -1.5-strike*.2;
        a.elbow.rotation.x = -.1;
      }
      body.rotation.x = .15;
      break;

    case "victory":
      arms[1].arm.rotation.x = -2.9;
      break;

    case "defeat":
      body.position.y = .32;
      body.rotation.x = -1.38;
      break;
  }
}
