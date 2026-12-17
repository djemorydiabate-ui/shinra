import { Game } from "./game.js";

function showStartupError(error) {
  console.error("SHINRA startup error:", error);
  const page=document.createElement("main");
  Object.assign(page.style,{
    minHeight:"100vh",display:"grid",placeContent:"center",padding:"28px",
    boxSizing:"border-box",background:"#080d1b",color:"#f4f8ff",
    fontFamily:"Arial,sans-serif",textAlign:"center"
  });
  const title=document.createElement("h1");
  title.textContent="SHINRA";
  Object.assign(title.style,{fontSize:"clamp(34px,8vw,64px)",letterSpacing:".12em",margin:"0 0 16px"});
  const heading=document.createElement("h2");
  heading.textContent="Démarrage 3D impossible";
  heading.style.color="#ffbd66";
  const message=document.createElement("p");
  message.textContent="Le moteur 3D n'a pas pu démarrer. Vérifie que ton navigateur autorise l'accélération graphique, puis réessaie.";
  message.style.maxWidth="560px";
  message.style.lineHeight="1.6";
  const details=document.createElement("details");
  details.style.cssText="margin:12px auto;max-width:560px;text-align:left";
  const summary=document.createElement("summary");
  summary.textContent="Détails techniques";
  const pre=document.createElement("pre");
  pre.style.cssText="white-space:pre-wrap;overflow-wrap:anywhere";
  pre.textContent=String(error?.stack||error?.message||error||"Erreur inconnue");
  details.append(summary,pre);
  const retry=document.createElement("button");
  retry.textContent="RÉESSAYER";
  retry.style.cssText="padding:14px 22px;border:0;border-radius:6px;background:#ef9c45;color:#171018;font-weight:bold";
  retry.addEventListener("click",()=>location.reload());
  page.append(title,heading,message,details,retry);
  document.body.replaceChildren(page);
}

// Let Three.js create and own its context. Probing a separate canvas first
// can consume a graphics context on devices with strict context limits.
try {
  const game=new Game();
  window.shinra=game;
  document.documentElement.dataset.graphics=
    game.renderer.capabilities.isWebGL2 ? "webgl2":"webgl1";
  game.renderer.domElement.addEventListener("webglcontextlost",event=>{
    event.preventDefault();
    game.playing=false;
    showStartupError(new Error("Le contexte graphique a été perdu. Recharge la page."));
  });
} catch(error) {
  showStartupError(error);
}
