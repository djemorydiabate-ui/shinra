let ctx;

export function enableAudio() {
  try {
    ctx ||= new AudioContext();
    ctx.resume();
  } catch {
    ctx = null;
  }
}

export function sound(type) {
  if(!ctx) return;

  const settings = {
    light:[240,65,.09],
    heavy:[160,32,.22],
    hit:[120,35,.15],
    block:[600,220,.09],
    jump:[150,420,.16],
    dodge:[400,120,.12],
    special:[700,100,.44],
    ultimate:[90,900,.85],
    victory:[320,700,.65]
  };

  const [a,b,d] = settings[type] || settings.hit;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;

  osc.type = type==="special" ? "sawtooth":"triangle";
  osc.frequency.setValueAtTime(a,now);
  osc.frequency.exponentialRampToValueAtTime(b,now+d);

  gain.gain.setValueAtTime(.13,now);
  gain.gain.exponentialRampToValueAtTime(.001,now+d);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(now+d);
}
