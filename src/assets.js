import { GLTFLoader } from
  "three/addons/loaders/GLTFLoader.js";

const loader = new GLTFLoader();

export const roster = [
  {
    name: "RYUKEN",
    color: 0x1756a1,
    hair: 0xdce5f1,
    energy: 0x35caff,
    special: "ORBE CÉLESTE",
    ultimate: "TEMPÊTE DIVINE",
    model: "./public/models/ryuken.glb"
  },
  {
    name: "KAIZEN",
    color: 0xa51e26,
    hair: 0x191728,
    energy: 0xff5520,
    special: "FLAMME ÉCARLATE",
    ultimate: "ÉRUPTION SOLAIRE",
    model: "./public/models/kaizen.glb"
  },
  {
    name: "AUREN",
    color: 0x287a68,
    hair: 0xe9c66d,
    energy: 0x72ffd0,
    special: "LAME DU ZÉPHYR",
    ultimate: "OURAGAN ASTRAL",
    model: "./public/models/auren.glb"
  }
];

export async function loadModel(path) {
  try {
    return await loader.loadAsync(path);
  } catch {
    return null;
  }
}
