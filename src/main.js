import { Game } from "./game.js";

function detectGraphics() {
  const canvas=document.createElement("canvas");
  let webgl2=null,webgl1=null;
  try { webgl2=canvas.getContext("webgl2"); } catch {}
  if(!webgl2) {
    try { webgl1=canvas.getContext("webgl") || canvas.getContext("experimental-webgl"); } catch {}
  }
  return webgl2 ? "WebGL 2" : webgl1 ? "WebGL 1" : null;
}

function showStartupError(error,graphics) {
  console.error(error);
  document.body.innerHTML=`
    <main style="min-height:100vh;display:grid;place-content:center;padding:28px;background:#080d1b;color:#f4f8ff;font-family:Arial,sans-serif;text-align:center">
      <h1 style="font-size:clamp(34px,8vw,64px);letter-spacing:.12em;margin:0 0 16px">SHINRA</h1>
      <h2 style="color:#ffbd66">Démarrage 3D impossible</h2>
      <p style="max-width:560px;line-height:1.6">${graphics ? "Le navigateur détecte "+graphics+", mais le moteur n'a pas réussi à créer le rendu." : "Ce navigateur ne donne accès ni à WebGL 2 ni à WebGL 1."}</p>
      <p style="max-width:560px;line-height:1.6">Essaie un navigateur récent, active l'accélération graphique si elle est disponible, puis recharge la page. Sur certains appareils anciens ou administrés, le rendu 3D peut être indisponible.</p>
      <details style="margin:12px auto;max-width:560px;text-align:left"><summary>Détails techniques</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${String(error?.message||error||"Erreur inconnue")}</pre></details>
      <button onclick="location.reload()" style="padding:14px 22px;border:0;border-radius:6px;background:#ef9c45;color:#171018;font-weight:bold">RÉESSAYER</button>
    </main>`;
}

const graphics=detectGraphics();
if(!graphics) {
  showStartupError(new Error("Aucun contexte WebGL disponible"),null);
} else {
  try {
    const game=new Game();
    window.shinra=game;
    document.documentElement.dataset.graphics=graphics.toLowerCase().replace(" ","");
    game.renderer.domElement.addEventListener("webglcontextlost",event=>{
      event.preventDefault();
      game.playing=false;
      showStartupError(new Error("Le contexte graphique a été perdu. Recharge la page."),graphics);
    });
  } catch(error) {
    showStartupError(error,graphics);
  }
}
