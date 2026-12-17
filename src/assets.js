import { GLTFLoader } from
  "three/addons/loaders/GLTFLoader.js";

const loader = new GLTFLoader();

export const roster = [
  {
    name: "RYUKEN",
    color: 0x1756a1,
    hair: 0xdce5f1,
    energy: 0x35caff,
    skin: 0xd49b7d,
    dark: 0x17263b,
    metal: 0xa8d8ec,
    special: "ORBE CÉLESTE",
    ultimate: "TEMPÊTE DIVINE",
    model: "./public/models/ryuken.glb"
  },
  {
    name: "KAIZEN",
    color: 0xa51e26,
    hair: 0x191728,
    energy: 0xff5520,
    skin: 0xb97859,
    dark: 0x201c2b,
    metal: 0xc98a55,
    special: "FLAMME ÉCARLATE",
    ultimate: "ÉRUPTION SOLAIRE",
    model: "./public/models/kaizen.glb"
  },
  {
    name: "AUREN",
    color: 0x287a68,
    hair: 0xe9c66d,
    energy: 0x72ffd0,
    skin: 0xe0b28f,
    dark: 0x173b38,
    metal: 0xd2c58d,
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
