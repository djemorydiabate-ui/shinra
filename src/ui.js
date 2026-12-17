import {applySkin} from "./characters.js";
export const $=id=>document.getElementById(id);

export function setupUI(game,controls) {
  function select(index) {
    game.selection=index;
    const container=$("roster");
    container.replaceChildren();
    game.fighters.forEach((fighter,i)=>{
      const button=document.createElement("button");
      button.className=i===index?"selected":"";
      button.innerHTML=fighter.data.name+'<small>'+(fighter.data.element||"ÉVEIL")+'</small>';
      button.onclick=()=>select(i);
      container.appendChild(button);
    });
  }
  select(0);
  $("skin").onchange=()=>{
    const fighter=game.fighters[game.selection];
    applySkin(fighter,Number($("skin").value));
  };

  async function launchGame() {
    try {
      await game.start();
    } catch(error) {
      console.error("SHINRA launch error:",error);
      game.loading=false;
      game.playing=false;
      $("loading").hidden=true;
      $("hud").hidden=true;
      $("mobile").hidden=true;
      $("menu").hidden=false;
      alert("Le combat n'a pas pu démarrer : "+(error?.message||error)+"\\nRéessaie en qualité « Performance ». Si le problème continue, envoie une capture de ce message.");
    }
  }
  $("start").onclick=launchGame;
  $("restart").onclick=launchGame;
  $("home").onclick=()=>game.home();

  const labels={
    forward:"Avancer",
    back:"Reculer",
    left:"Gauche",
    right:"Droite",
    jump:"Saut",
    light:"Rapide",
    heavy:"Puissant",
    special:"Spéciale",
    ultimate:"Ultime",
    block:"Défense",
    dodge:"Esquive",
    lock:"Verrouillage"
  };

  function renderKeys() {
    $("bindings").replaceChildren();

    for(const [action,key] of Object.entries(
      controls.bindings
    )) {
      const b=document.createElement("button");

      b.textContent=labels[action]+" : "+
        (key===" " ? "ESPACE":key.toUpperCase());

      b.onclick=()=>{
        controls.rebind=action;
        b.textContent="Appuie sur une touche";
      };

      $("bindings").appendChild(b);
    }
  }

  controls.onChange=renderKeys;

  $("settings").onclick=()=>{
    $("menu").hidden=true;
    $("config").hidden=false;
    renderKeys();
  };

  $("closeConfig").onclick=()=>{
    controls.rebind=null;
    $("menu").hidden=false;
    $("config").hidden=true;
  };
}

export function updateHUD(a,b,time) {
  $("hp1").style.width=a.hp+"%";
  $("hp2").style.width=b.hp+"%";
  $("cp1").style.width=a.chakra+"%";
  $("cp2").style.width=b.chakra+"%";

  $("timer").textContent=Math.max(0,Math.ceil(time));

  $("combo").textContent=
    a.comboTimer>0 && a.combo>1 ?
      a.combo+" COMBO":"";
}
