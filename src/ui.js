export const $=id=>document.getElementById(id);

export function setupUI(game,controls) {
  function select(index) {
    game.selection=index;
    [$("ryu"),$("kai"),$("sora")].forEach((button,i)=>{
      button.classList.toggle("selected",i===index);
    });
  }

  $("ryu").onclick=()=>select(0);
  $("kai").onclick=()=>select(1);
  $("sora").onclick=()=>select(2);

  $("start").onclick=()=>game.start();
  $("restart").onclick=()=>game.start();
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
