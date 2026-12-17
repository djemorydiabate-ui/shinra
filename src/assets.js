import { GLTFLoader } from
  "three/addons/loaders/GLTFLoader.js";

const loader = new GLTFLoader();

export const roster = [
  {
    name: "RYUKEN",
    element: "ASTRAL",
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
    element: "BRAISE",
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
    element: "VENT",
    color: 0x287a68,
    hair: 0xe9c66d,
    energy: 0x72ffd0,
    skin: 0xe0b28f,
    dark: 0x173b38,
    metal: 0xd2c58d,
    special: "LAME DU ZÉPHYR",
    ultimate: "OURAGAN ASTRAL",
    model: "./public/models/auren.glb"
  },
  {name:"VAYU",element:"VENT",color:3633082,hair:14280959,energy:5622527,skin:13208944,dark:0x182033,metal:0xc6d4e4,special:"ART VENT",ultimate:"ÉVEIL VAYU",model:"./public/models/vayu.glb"},
  {name:"KAGETSU",element:"OMBRE",color:5651331,hair:2366773,energy:11767039,skin:14198921,dark:0x182033,metal:0xc6d4e4,special:"ART OMBRE",ultimate:"ÉVEIL KAGETSU",model:"./public/models/kagetsu.glb"},
  {name:"RAIZEN",element:"FOUDRE",color:10173495,hair:15778924,energy:16737598,skin:11104083,dark:0x182033,metal:0xc6d4e4,special:"ART FOUDRE",ultimate:"ÉVEIL RAIZEN",model:"./public/models/raizen.glb"},
  {name:"MIYORA",element:"LUMIÈRE",color:9202223,hair:10212805,energy:16766571,skin:14725775,dark:0x182033,metal:0xc6d4e4,special:"ART LUMIÈRE",ultimate:"ÉVEIL MIYORA",model:"./public/models/miyora.glb"},
  {name:"GUREN",element:"BRAISE",color:2591622,hair:11975119,energy:7208929,skin:12157544,dark:0x182033,metal:0xc6d4e4,special:"ART BRAISE",ultimate:"ÉVEIL GUREN",model:"./public/models/guren.glb"},
  {name:"SEIRYU",element:"EAU",color:5401498,hair:9255990,energy:8232191,skin:13208944,dark:0x182033,metal:0xc6d4e4,special:"ART EAU",ultimate:"ÉVEIL SEIRYU",model:"./public/models/seiryu.glb"},
  {name:"AKARI",element:"AUBE",color:11947107,hair:15131096,energy:16745655,skin:14198921,dark:0x182033,metal:0xc6d4e4,special:"ART AUBE",ultimate:"ÉVEIL AKARI",model:"./public/models/akari.glb"},
  {name:"KORO",element:"ROCHE",color:6648650,hair:2435652,energy:11855466,skin:11104083,dark:0x182033,metal:0xc6d4e4,special:"ART ROCHE",ultimate:"ÉVEIL KORO",model:"./public/models/koro.glb"},
  {name:"TSUKI",element:"LUNE",color:3427456,hair:8231864,energy:9149695,skin:14725775,dark:0x182033,metal:0xc6d4e4,special:"ART LUNE",ultimate:"ÉVEIL TSUKI",model:"./public/models/tsuki.glb"},
  {name:"RENJIRO",element:"ACIER",color:10180406,hair:12680013,energy:16752730,skin:12157544,dark:0x182033,metal:0xc6d4e4,special:"ART ACIER",ultimate:"ÉVEIL RENJIRO",model:"./public/models/renjiro.glb"},
  {name:"HAYATE",element:"TEMPÊTE",color:3633082,hair:14280959,energy:5622527,skin:13208944,dark:0x182033,metal:0xc6d4e4,special:"ART TEMPÊTE",ultimate:"ÉVEIL HAYATE",model:"./public/models/hayate.glb"},
  {name:"SHION",element:"GLACE",color:5651331,hair:2366773,energy:11767039,skin:14198921,dark:0x182033,metal:0xc6d4e4,special:"ART GLACE",ultimate:"ÉVEIL SHION",model:"./public/models/shion.glb"},
  {name:"DAIGO",element:"SÉISME",color:10173495,hair:15778924,energy:16737598,skin:11104083,dark:0x182033,metal:0xc6d4e4,special:"ART SÉISME",ultimate:"ÉVEIL DAIGO",model:"./public/models/daigo.glb"},
  {name:"YUZURI",element:"FLORAISON",color:9202223,hair:10212805,energy:16766571,skin:14725775,dark:0x182033,metal:0xc6d4e4,special:"ART FLORAISON",ultimate:"ÉVEIL YUZURI",model:"./public/models/yuzuri.glb"},
  {name:"KUROHA",element:"NÉANT",color:2591622,hair:11975119,energy:7208929,skin:12157544,dark:0x182033,metal:0xc6d4e4,special:"ART NÉANT",ultimate:"ÉVEIL KUROHA",model:"./public/models/kuroha.glb"},
  {name:"TOMA",element:"ÉCHO",color:5401498,hair:9255990,energy:8232191,skin:13208944,dark:0x182033,metal:0xc6d4e4,special:"ART ÉCHO",ultimate:"ÉVEIL TOMA",model:"./public/models/toma.glb"},
  {name:"ASUKA",element:"ASTRAL",color:11947107,hair:15131096,energy:16745655,skin:14198921,dark:0x182033,metal:0xc6d4e4,special:"ART ASTRAL",ultimate:"ÉVEIL ASUKA",model:"./public/models/asuka.glb"},
  {name:"JINRA",element:"TONNERRE",color:6648650,hair:2435652,energy:11855466,skin:11104083,dark:0x182033,metal:0xc6d4e4,special:"ART TONNERRE",ultimate:"ÉVEIL JINRA",model:"./public/models/jinra.glb"},
  {name:"MIZUKI",element:"MARÉE",color:3427456,hair:8231864,energy:9149695,skin:14725775,dark:0x182033,metal:0xc6d4e4,special:"ART MARÉE",ultimate:"ÉVEIL MIZUKI",model:"./public/models/mizuki.glb"},
  {name:"REIKA",element:"CRISTAL",color:10180406,hair:12680013,energy:16752730,skin:12157544,dark:0x182033,metal:0xc6d4e4,special:"ART CRISTAL",ultimate:"ÉVEIL REIKA",model:"./public/models/reika.glb"},
  {name:"SEN",element:"BRAISE",color:3633082,hair:14280959,energy:5622527,skin:13208944,dark:0x182033,metal:0xc6d4e4,special:"ART BRAISE",ultimate:"ÉVEIL SEN",model:"./public/models/sen.glb"},
  {name:"ORION",element:"COSMOS",color:5651331,hair:2366773,energy:11767039,skin:14198921,dark:0x182033,metal:0xc6d4e4,special:"ART COSMOS",ultimate:"ÉVEIL ORION",model:"./public/models/orion.glb"},
  {name:"KAZE",element:"ZÉPHYR",color:10173495,hair:15778924,energy:16737598,skin:11104083,dark:0x182033,metal:0xc6d4e4,special:"ART ZÉPHYR",ultimate:"ÉVEIL KAZE",model:"./public/models/kaze.glb"},
  {name:"NOVA",element:"NOVA",color:9202223,hair:10212805,energy:16766571,skin:14725775,dark:0x182033,metal:0xc6d4e4,special:"ART NOVA",ultimate:"ÉVEIL NOVA",model:"./public/models/nova.glb"},
  {name:"TAIGA",element:"SYLVE",color:2591622,hair:11975119,energy:7208929,skin:12157544,dark:0x182033,metal:0xc6d4e4,special:"ART SYLVE",ultimate:"ÉVEIL TAIGA",model:"./public/models/taiga.glb"},
  {name:"HIKARI",element:"RAYON",color:5401498,hair:9255990,energy:8232191,skin:13208944,dark:0x182033,metal:0xc6d4e4,special:"ART RAYON",ultimate:"ÉVEIL HIKARI",model:"./public/models/hikari.glb"},
  {name:"RAKU",element:"SABLE",color:11947107,hair:15131096,energy:16745655,skin:14198921,dark:0x182033,metal:0xc6d4e4,special:"ART SABLE",ultimate:"ÉVEIL RAKU",model:"./public/models/raku.glb"},
  {name:"ENZO",element:"VORTEX",color:6648650,hair:2435652,energy:11855466,skin:11104083,dark:0x182033,metal:0xc6d4e4,special:"ART VORTEX",ultimate:"ÉVEIL ENZO",model:"./public/models/enzo.glb"},
  {name:"SAYURI",element:"ÉCLAT",color:3427456,hair:8231864,energy:9149695,skin:14725775,dark:0x182033,metal:0xc6d4e4,special:"ART ÉCLAT",ultimate:"ÉVEIL SAYURI",model:"./public/models/sayuri.glb"},
  {name:"ZENKO",element:"ÉTHER",color:10180406,hair:12680013,energy:16752730,skin:12157544,dark:0x182033,metal:0xc6d4e4,special:"ART ÉTHER",ultimate:"ÉVEIL ZENKO",model:"./public/models/zenko.glb"},
];

export async function loadModel(path) {
  try {
    return await loader.loadAsync(path);
  } catch {
    return null;
  }
}
