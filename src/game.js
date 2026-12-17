import * as T from "three";
import {roster} from "./assets.js";
import {createFighter,upgradeFighter} from "./characters.js";
import {animateFighter} from "./animations.js";
import {createArena} from "./arena.js";
import {Combat,computer} from "./combat.js";
import {Effects} from "./effects.js";
import {FightCamera} from "./camera.js";
import {Controls} from "./controls.js";
import {setupMobile} from "./mobile.js";
import {enableAudio,sound} from "./audio.js";
import {$,setupUI,updateHUD} from "./ui.js";

export class Game {
  constructor() {
    this.scene=new T.Scene();

    this.camera=new T.PerspectiveCamera(
      48,innerWidth/innerHeight,.1,100
    );

    this.camera.position.set(0,4,11);

    this.renderer=new T.WebGLRenderer({
      antialias:true,
      powerPreference:"high-performance"
    });

    this.renderer.outputColorSpace=T.SRGBColorSpace;
    this.renderer.shadowMap.enabled=true;
    this.renderer.shadowMap.type=T.PCFShadowMap;

    $("game").appendChild(this.renderer.domElement);

    this.arena=createArena(this.scene);
    this.effects=new Effects(this.scene);
    this.combat=new Combat(this.scene,this.effects);
    this.follow=new FightCamera(this.camera);
    this.controls=new Controls();

    this.fighters=roster.map((data,index)=>
      createFighter(this.scene,data,index===0 ? -2.5:2.5)
    );
    this.fighters.forEach((fighter,index)=>{
      fighter.group.visible=index<2;
    });

    this.selection=0;
    this.playing=false;
    this.finished=false;
    this.pixelRatio=1;
    this.time=99;
    this.elapsed=0;
    this.frames=0;
    this.modelPromise=null;
    this.messageTime=0;

    this.combat.onUltimate=f=>{
      $("announcement").textContent=f.data.ultimate;
      this.messageTime=1.4;
    };

    setupMobile(this.controls);
    setupUI(this,this.controls);

    this.resize();

    window.addEventListener("resize",()=>this.resize());

    document.addEventListener("visibilitychange",()=>{
      this.controls.reset();
      this.last=performance.now();
    });

    this.last=performance.now();

    requestAnimationFrame(t=>this.loop(t));
  }

  resize() {
    this.camera.aspect=innerWidth/innerHeight;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(innerWidth,innerHeight);
  }

  async start() {
    if(this.playing || this.loading) return;
    if($("mode").value==="online") {
      alert("Le mode en ligne est affiché en aperçu, mais le serveur multijoueur et le matchmaking ne sont pas encore installés. Les combats CPU et entraînement restent disponibles.");
      return;
    }

    this.loading=true;
    enableAudio();

    $("menu").hidden=true;
    $("result").hidden=true;
    $("loading").hidden=false;

    this.quality=$("quality").value;
    this.pixelRatio=this.quality==="high" ?
      Math.min(devicePixelRatio,2):
      this.quality==="low" ? .8:
      Math.min(devicePixelRatio,1.35);

    this.renderer.shadowMap.enabled=this.quality!=="low";

    this.effects.limit=this.quality==="low" ? 65:160;

    this.resize();
    this.arena.setTheme($("arena").value);

    if(!this.modelPromise) {
      // External character models are optional: a failed download must never
      // prevent the procedural fighters from entering the match.
      this.modelPromise=Promise.allSettled(
        this.fighters.map(f=>upgradeFighter(f))
      );
    }

    // Do not block combat startup on optional network model downloads.
    // The procedural fighter is already ready and remains playable offline.

    this.player=this.fighters[this.selection];
    this.enemy=this.fighters[(this.selection+1)%this.fighters.length];

    for(const fighter of this.fighters) {
      fighter.group.visible=fighter===this.player || fighter===this.enemy;
    }

    this.combat.clear();
    this.effects.clear();

    for(const [i,f] of [this.player,this.enemy].entries()) {
      f.group.position.set(i===0 ? -2.5:2.5,0,0);
      f.direction.set(i===0 ? 1:-1,0,0);
      f.group.rotation.y=i===0 ? Math.PI/2:-Math.PI/2;

      f.velocity.set(0,0,0);

      Object.assign(f,{
        hp:100,
        chakra:65,
        state:"idle",
        remaining:0,
        duration:0,
        combo:0,
        comboTimer:0,
        blocking:false,
        invulnerable:0,
        attack:null,
        vy:0,
        locked:true,
        aiTimer:.65,
        guardTime:0
      });

      f.cooldown={special:0,ultimate:0,dodge:0};
    }

    this.time=99;
    this.finished=false;
    this.controls.reset();
    this.controls.active=true;

    $("name1").textContent=this.player.data.name;
    $("name2").textContent=this.enemy.data.name;

    $("loading").hidden=true;
    $("hud").hidden=false;

    $("mobile").hidden=!(
      navigator.maxTouchPoints>0 ||
      matchMedia("(pointer: coarse)").matches
    );

    $("announcement").textContent="COMBAT !";
    this.messageTime=.85;

    this.follow.angle=0;
    this.camera.position.set(0,5,
      this.camera.aspect<.8 ? 23:11);

    this.loading=false;
    this.playing=true;

    updateHUD(this.player,this.enemy,this.time);
  }

  home() {
    this.playing=false;
    this.finished=false;
    this.controls.active=false;
    this.controls.reset();
    this.combat.clear();
    this.effects.clear();

    $("result").hidden=true;
    $("hud").hidden=true;
    $("mobile").hidden=true;
    $("menu").hidden=false;
    $("announcement").textContent="";
    $("combo").textContent="";

    for(const f of this.fighters) {
      f.state="idle";
      f.remaining=0;
      f.group.position.y=0;
    }
  }

  finish() {
    this.playing=false;
    this.finished=true;
    this.controls.active=false;
    this.controls.reset();

    const draw=this.player.hp===this.enemy.hp;
    const win=this.player.hp>this.enemy.hp;

    this.player.state=draw ? "idle":
      win ? "victory":"defeat";

    this.enemy.state=draw ? "idle":
      win ? "defeat":"victory";

    this.combat.clear();

    $("announcement").textContent="";
    $("combo").textContent="";
    $("mobile").hidden=true;

    $("resultText").textContent=draw ?
      "ÉGALITÉ":win ? "VICTOIRE":"DÉFAITE";

    $("result").hidden=false;

    sound("victory");
  }

  update(realDt) {
    const a=this.player;
    const b=this.enemy;

    this.combat.cinematic=Math.max(
      0,this.combat.cinematic-realDt
    );

    const dt=realDt*(
      this.combat.cinematic>0 ? .55:1
    );

    const training=$("mode").value==="training";
    if(!training) this.time-=dt;

    const input=this.follow.convert(
      this.controls.read()
    );

    const ai=training ? {x:0,z:0} : computer(b,a,dt);

    this.combat.updateFighter(a,b,input,dt);

    if(b.hp>0)
      this.combat.updateFighter(b,a,ai,dt);
    else if(training) {
      // Keep the training target available after a knockout.
      b.hp=100;
      b.chakra=65;
      b.state="idle";
      b.remaining=0;
      b.attack=null;
      b.velocity.set(0,0,0);
      b.group.position.set(2.5,0,0);
    }

    this.combat.separate(a,b);
    this.combat.updateShots(dt);

    this.follow.update(a,b,this.combat,realDt);

    for(const f of this.fighters)
      animateFighter(f,dt);

    this.effects.update(dt);

    this.messageTime-=realDt;

    if(this.messageTime<=0)
      $("announcement").textContent="";

    updateHUD(a,b,this.time);

    if(a.hp<=0 || (!training && (b.hp<=0 || this.time<=0)))
      this.finish();
  }

  performanceCheck(dt) {
    if(this.quality!=="auto") return;

    this.elapsed+=dt;
    this.frames++;

    if(this.elapsed<2) return;

    const fps=this.frames/this.elapsed;
    let ratio=this.pixelRatio;

    if(fps<35) ratio=Math.max(.65,ratio-.15);
    if(fps>54) ratio=Math.min(
      devicePixelRatio,1.5,ratio+.08
    );

    if(Math.abs(ratio-this.pixelRatio)>.01) {
      this.pixelRatio=ratio;
      this.resize();
    }

    this.renderer.shadowMap.enabled=fps>32;

    this.frames=0;
    this.elapsed=0;
  }

  loop(now) {
    const raw=(now-this.last)/1000;
    this.last=now;

    const dt=Math.min(.04,Math.max(.001,raw));

    if(!document.hidden) {
      if(this.playing) {
        this.update(dt);
        this.performanceCheck(raw);
      } else {
        for(const f of this.fighters)
          animateFighter(f,dt);

        if(!this.finished) {
          this.camera.position.set(
            Math.sin(now*.00016)*8,4.1,10
          );

          this.camera.lookAt(0,1,0);
        }
      }

      this.renderer.render(this.scene,this.camera);
    }

    requestAnimationFrame(t=>this.loop(t));
  }
}
