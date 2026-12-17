import { Game } from "./game.js";

try {
  const game=new Game();
  window.shinra=game;
} catch(error) {
  console.error(error);

  document.body.innerHTML=`
    <main style="padding:30px;font-family:Arial">
      <h1>SHINRA</h1>
      <p>Impossible de démarrer le moteur 3D.</p>
      <p>Vérifie la disponibilité de WebGL 2.</p>
    </main>
  `;
}
