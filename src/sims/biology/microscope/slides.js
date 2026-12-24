// The slides of the microscope. Every picture is laid out at its true size: positions are in micrometres (µm),
// in the way the eyepiece shows them, with 0,0 in the middle of the slide. `u` = micrometres per picture pixel.
//
// Kinds of layers:
//   picture  one photograph, at x, y, turned by `turn`; `at` lists the objectives that show it (default: all)
//   tiles    a large sheet laid out from square tiles, `tile` pixels wide (default 256), whose edges fit together
//            (`edges`: the kind of the north, south, east and west edge of each tile); `shift`: where the sheet starts (µm)
//   repeat   a texture without borders
//   scatter  many copies of one picture (or of the `n` pictures in a strip), spread by chance but always in the same places;
//            `first`: the place of the copy that is there when you start

const ONION_NUCLEI = [[[0, 464], [16, 669], [19, 1063], [28, 472], [39, 42], [41, 465], [41, 1314], [47, 1229], [50, 1052], [51, 273], [64, 1399], [65, 602], [69, 161], [70, 246], [72, 864], [75, 928], [83, 1214], [83, 1346], [87, 1401], [91, 658], [97, 1077], [104, 430], [119, 163], [122, 449], [123, 803], [129, 638], [130, 356], [132, 1013], [141, 1077], [145, 1324], [149, 31], [153, 358], [160, 583], [167, 129], [168, 1266], [169, 1085], [178, 307], [180, 245], [182, 1078], [188, 1399], [192, 886], [205, 596], [207, 534], [208, 1213], [209, 686], [211, 859], [211, 1238], [226, 255], [232, 483], [242, 84], [243, 849], [243, 1290], [245, 1043], [248, 1204], [255, 485], [261, 775], [262, 1273], [263, 392], [263, 1062], [278, 250], [281, 411], [291, 973], [301, 1196], [315, 595], [318, 724], [318, 241], [333, 867], [334, 568], [335, 1000], [338, 1298], [339, 1377], [340, 710], [344, 376], [348, 1147], [353, 817], [355, 133], [357, 369], [367, 1271], [370, 691], [373, 1096], [385, 117], [385, 377], [393, 1390], [396, 1098], [406, 1024], [411, 878], [413, 1238], [415, 53], [421, 794], [429, 377], [432, 1350], [438, 50], [443, 616], [452, 1028], [456, 983], [458, 238], [458, 1136], [458, 522], [476, 402], [476, 541], [477, 1248], [479, 200], [484, 54], [489, 498], [494, 1388], [497, 747], [497, 1096], [505, 961], [507, 391], [509, 516], [509, 477], [517, 1390], [521, 1145], [523, 1215], [527, 731], [528, 387], [535, 596], [535, 864], [537, 261], [537, 1177], [538, 1204], [542, 1339], [544, 1277], [544, 1094], [555, 78], [557, 211], [563, 1051], [574, 556], [580, 664], [586, 1053], [589, 1290], [599, 105], [599, 437], [602, 216], [611, 1002], [613, 940], [621, 814], [626, 668], [627, 16], [636, 594], [642, 1282], [645, 35], [646, 912], [647, 229], [651, 1146], [659, 596], [678, 556], [679, 219], [679, 875], [682, 1273], [684, 471], [685, 1125], [697, 692], [698, 192], [698, 340], [699, 825], [708, 0], [720, 456], [720, 588], [721, 1401], [725, 138], [736, 1022], [741, 719], [744, 830], [746, 1103], [748, 1258], [749, 1], [758, 65], [767, 1037], [769, 630], [782, 566], [787, 649], [789, 843], [793, 1], [794, 1298], [796, 938], [800, 1116], [801, 206], [814, 957], [821, 833], [822, 367], [822, 1270], [834, 961], [839, 1076], [840, 26], [840, 806], [841, 1229], [841, 125], [843, 1191], [847, 488], [850, 614], [860, 481], [863, 607], [870, 289], [871, 15], [872, 731], [889, 262], [891, 615], [891, 1188], [892, 11], [901, 1114], [909, 889], [921, 252], [921, 1296], [924, 1116], [931, 181], [935, 615], [936, 474], [949, 1065], [951, 1003], [962, 1212], [963, 61], [964, 1345], [966, 264], [979, 145], [982, 640], [988, 333], [996, 1016], [999, 868], [1006, 1239], [1009, 1350], [1011, 275], [1013, 629], [1034, 625], [1034, 1150], [1044, 26], [1048, 95], [1049, 1008], [1051, 499], [1052, 1169], [1054, 1363], [1073, 253], [1073, 385], [1074, 501], [1084, 80], [1084, 212], [1086, 1353], [1089, 999], [1091, 830], [1093, 856], [1096, 766], [1105, 675], [1105, 1326], [1109, 370], [1115, 1134], [1121, 759], [1128, 1127], [1136, 539], [1146, 190], [1152, 888], [1167, 111], [1175, 499], [1176, 1259], [1178, 320], [1189, 1253], [1190, 709], [1194, 404], [1195, 83], [1196, 1380], [1200, 1226], [1204, 578], [1214, 866], [1214, 998], [1218, 269], [1226, 694], [1227, 1191], [1236, 577], [1239, 267], [1240, 1380], [1247, 1160], [1250, 837], [1250, 983], [1256, 898], [1265, 454], [1268, 1388], [1271, 258], [1278, 1149], [1281, 1381], [1286, 450], [1288, 804], [1299, 1145], [1307, 108], [1314, 313], [1317, 439], [1319, 933], [1335, 603], [1335, 1017], [1335, 820], [1344, 1346], [1346, 750], [1347, 99], [1350, 776], [1358, 352], [1362, 1365], [1363, 575], [1364, 464], [1370, 325], [1370, 1195], [1383, 319], [1386, 1279], [1387, 681], [1390, 190], [1399, 401], [1401, 608], [1406, 1067]]];
const ONION_WALLS = [[[1185, 809], [1326, 870], [554, 778], [478, 914], [1022, 696], [655, 410], [18, 1168], [925, 388], [1279, 1044], [1364, 36], [625, 1345], [265, 1141], [1161, 648], [270, 149], [124, 528], [261, 313], [1032, 1071], [745, 777], [1218, 474], [268, 18], [1170, 1339], [1341, 163], [939, 1399], [84, 1281], [1213, 931], [721, 524], [571, 159], [1310, 367], [867, 1015], [1069, 1236], [478, 1322], [693, 62], [393, 190], [388, 1192], [757, 178], [832, 668], [319, 919], [1281, 701], [916, 837], [749, 907], [1158, 1089], [205, 793]]];
const RED_CELLS = [[[560, 781], [1251, 52], [545, 93], [1324, 816], [936, 510], [214, 1167], [942, 1134], [243, 334], [1312, 436], [577, 1107], [867, 54], [231, 854], [870, 814], [634, 465], [151, 34], [343, 594], [1087, 280], [1197, 1148], [107, 634], [1406, 1038], [1132, 627], [370, 1328], [48, 226], [1117, 840], [755, 641], [496, 293], [692, 941], [396, 1022], [1380, 1312], [325, 112]]];

const NUCLEUS = { en: 'nucleus', id: 'inti sel' };
const WALL = { en: 'cell wall', id: 'dinding sel' };
const PARAMECIUM = { en: 'Paramecium', id: 'Paramecium' };

const sprite = (file, u, x, y, turn = 0, more = {}) => ({ kind: 'picture', file, u, x, y, turn, ...more });
const euglena = (x, y, turn) => sprite('euglena', 0.16, x, y, turn, { name: { en: 'Euglena', id: 'Euglena' }, nameOff: [10, 0] });
const diatom = (x, y, turn) => sprite('pinnularia', 0.16, x, y, turn, { name: { en: 'diatom (Pinnularia)', id: 'diatom (Pinnularia)' } });
const spirogyra = (x, y, turn) => sprite('spirogyra', 0.21, x, y, turn, { name: { en: 'Spirogyra (green alga)', id: 'Spirogyra (ganggang hijau)' } });
const keratella = (x, y, turn) => sprite('keratella', 0.16, x, y, turn, { name: { en: 'rotifer (Keratella)', id: 'rotifera (Keratella)' } });

/**
 * z: height of the stage where this slide is in focus (µm); reach: how far the slide can be moved from its middle (µm).
 * range: for one objective, the only area that was photographed [x0, x1, y0, y1].
 * labels: [x, y, text, objectives]; marks: places inside the tiles that carry a label. size: how large the named thing is
 * (µm), when the picture does not say it: a small thing gets a ring around it.
 */
export const SLIDES = {
  letter: {
    name: { en: 'Letter e (newspaper)', id: 'Huruf e (kertas koran)' },
    z: 0, reach: 1200, blob: 'e',
    layers: [
      { kind: 'repeat', file: 'paper', u: 2.4 },
      sprite('letter-e', 2, 0, 0, Math.PI),
    ],
    note: {
      en: 'The letter and the paper are computer-made pictures, 1.4 mm high like real newspaper print.',
      id: 'Huruf dan kertas ini gambar buatan komputer, tingginya 1,4 mm seperti cetakan koran sungguhan.',
    },
  },
  onion: {
    name: { en: 'Onion skin (epidermis)', id: 'Epidermis bawang bombai' },
    z: 0, reach: 1500, blob: '#d9d2c4',
    layers: [
      { kind: 'tiles', file: 'onion', u: 0.879, tile: 1408, edges: [[0, 0, 0, 0]], shift: [-281.3, 253.2], seed: 11, at: [0, 1, 2],
        marks: [{ text: NUCLEUS, size: 14, spots: ONION_NUCLEI, at: [1, 2] }, { text: WALL, spots: ONION_WALLS, at: [1, 2] }] },
      // With the 100× lens there is another photograph, laid where the view was. `centres`: the place in it that comes in the
      // middle when the student had a nucleus (`part`) there, and when not.
      { kind: 'picture', file: 'onion-1000', u: 0.3516, x: 0, y: 0, at: [3], part: NUCLEUS, centres: [[9.7, 10.4], [-30.4, 10]], half: [179, 101],
        labels: [[9.7, 10.4, NUCLEUS], [97, 55, NUCLEUS], [-53, 38, NUCLEUS], [-13, 12, WALL], [59.5, 39, WALL], [-74, 27, WALL]] },
    ],
    note: {
      en: 'Photographs of the thin skin from inside an onion bulb, stained with iodine. The sheet is put together from pieces of one photograph and retouched, so groups of cells come back. With the 100× lens you see another photograph of the same kind of skin.',
      id: 'Foto selaput tipis di bagian dalam umbi bawang bombai, diwarnai iodin. Lembarannya disusun dari potongan-potongan satu foto dan dirapikan, jadi kelompok sel yang sama muncul berulang. Dengan lensa 100× kamu melihat foto lain dari jenis selaput yang sama.',
    },
    credit: 'bcc',
  },
  stem: {
    name: { en: 'Clover stem, cut across', id: 'Batang semanggi (Trifolium), irisan melintang' },
    z: 34, reach: 900, blob: '#5fb3ac',
    range: { 2: [-370, 320, -505, -276], 3: [-686, -568, -340.5, -338] },
    layers: [
      sprite('stem', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('stem-400', 1.0548, -24.8, -390.5, 0, { at: [2] }),
      sprite('stem-1000', 0.2637, -627.2, -339.3, 0, { at: [3] }),
    ],
    labels: [
      [-120, 60, { en: 'pith', id: 'empulur' }, [0, 1]],
      [481, 212, { en: 'vascular bundle', id: 'berkas pengangkut' }, [0, 1]],
      [0, -638, { en: 'epidermis', id: 'epidermis' }, [0, 1, 2]],
      [-85, -487, { en: 'xylem vessels', id: 'pembuluh xilem' }, [2]],
      [110, -505, { en: 'xylem vessels', id: 'pembuluh xilem' }, [2]],
      [-420, -455, { en: 'xylem vessels', id: 'pembuluh xilem' }, [2]],
      [-105, -262, { en: 'pith', id: 'empulur' }, [2]],
      [-613, -381, { en: 'xylem vessel', id: 'pembuluh xilem' }, [3]],
      [-641, -323, WALL, [3]],
    ],
    note: {
      en: 'Three photographs of the same stem, coloured with green and red dye. Clover (Trifolium) is a dicot: its vascular bundles stand in a ring. With the 40× and 100× lenses only a part was photographed.',
      id: 'Tiga foto dari batang yang sama, diwarnai zat hijau dan merah. Semanggi ini (Trifolium, bukan semanggi air) adalah tumbuhan dikotil: berkas pengangkutnya tersusun melingkar. Dengan lensa 40× dan 100× hanya sebagian yang difoto.',
    },
    credit: 'bcc',
  },
  blood: {
    name: { en: 'Human blood smear', id: 'Apusan darah manusia' },
    z: -42, reach: 1500, blob: '#c8375f',
    layers: [
      { kind: 'tiles', file: 'blood', u: 0.2637, tile: 1408, edges: [[0, 0, 0, 0]], seed: 5,
        marks: [{ text: { en: 'red blood cell', id: 'sel darah merah' }, spots: RED_CELLS, at: [2, 3] }] },
      { kind: 'scatter', file: 'white-cells', u: 0.2637, n: 5, step: 220, fill: 1, seed: 8, over: true, size: 13,
        name: { en: 'white blood cell', id: 'sel darah putih' }, at: [0, 1, 2, 3], nameAt: [1, 2, 3] },
    ],
    note: {
      en: 'Photographs of a stained human blood smear. The smear is put together from two photographs that come back again and again, with about one white cell for every 700 red cells, as in healthy blood.',
      id: 'Foto apusan darah manusia yang diwarnai. Apusannya disusun dari dua foto yang muncul berulang, dengan sekitar satu sel putih untuk setiap 700 sel merah, seperti pada darah sehat.',
    },
    credit: 'bcc',
  },
  paramecium: {
    name: { en: 'Paramecium', id: 'Paramecium' },
    z: 58, reach: 1500, blob: '#cfcfae',
    layers: [
      sprite('paramecium5', 0.1276, -850, 350, 0, { name: PARAMECIUM, nameAt: [0, 1],
        labels: [[-100, 19, { en: 'cilia', id: 'silia' }, [2, 3]], [-27, 4, { en: 'contractile vacuole', id: 'vakuola berdenyut' }, [2, 3]], [38, -1, { en: 'mouth groove', id: 'celah mulut' }, [2, 3]]] }),
      sprite('debris', 0.7, -396, 278, 4.363),
      sprite('paramecium1', 0.2, 0, 0, 0, { name: PARAMECIUM, nameAt: [0, 1],
        labels: [[-48, 14, { en: 'food vacuole', id: 'vakuola makanan' }, [2, 3]], [-8, -13, { en: 'mouth groove', id: 'celah mulut' }, [2, 3]]] }),
      sprite('paramecium2', 0.516, 420, -420, 0.5, { name: PARAMECIUM, nameAt: [0, 1, 2] }),
      sprite('paramecium3', 0.516, -250, -640, 0, { name: PARAMECIUM, nameAt: [0, 1, 2] }),
      sprite('paramecium4', 0.516, 1150, 700, 0.6, { name: PARAMECIUM, nameAt: [0, 1, 2] }),
      sprite('paramecium2', 0.516, -1250, -500, 2.2, { name: PARAMECIUM, nameAt: [0, 1, 2] }),
      sprite('paramecium3', 0.516, 250, 1050, 1.8, { name: PARAMECIUM, nameAt: [0, 1, 2] }),
      sprite('paramecium4', 0.516, 1250, -950, 2.6, { name: PARAMECIUM, nameAt: [0, 1, 2] }),
      sprite('paramecium1', 0.2, -1100, 1150, 2.4, { name: PARAMECIUM, nameAt: [0, 1, 2] }),
      sprite('big-ciliate', 0.516, 980, -180, 0.35, { name: { en: 'another, bigger one-celled creature', id: 'makhluk bersel satu lain yang lebih besar' }, nameAt: [0, 1, 2] }),
    ],
    note: {
      en: 'Photographs of living Paramecium caudatum. Each cell was cut out of its photograph and laid here at its true size. Real ones swim fast.',
      id: 'Foto Paramecium caudatum hidup. Setiap sel dipotong dari fotonya dan diletakkan di sini dengan ukuran sebenarnya. Aslinya berenang cepat.',
    },
    credit: 'inat',
  },
  cheek: {
    name: { en: 'Human cheek cells', id: 'Sel pipi manusia' },
    z: -18, reach: 1500, blob: '#7f9be8',
    layers: [
      { kind: 'scatter', file: 'cheek', u: 0.18, n: 1, step: 300, fill: 0.8, seed: 21, turn: true, first: [42, -11.5],
        labels: [[-42, 11.5, NUCLEUS, [2, 3]]] },
    ],
    note: {
      en: 'Photograph of three human cheek cells stained with methylene blue. The slide shows many copies of it, turned in different ways.',
      id: 'Foto tiga sel pipi manusia yang diwarnai metilen biru. Preparat ini menampilkan banyak salinannya yang diputar ke berbagai arah.',
    },
    credit: 'cheek',
  },
  pondwater: {
    name: { en: 'Pond water', id: 'Air kolam' },
    z: 26, reach: 1500, blob: '#9dbb7a',
    layers: [
      euglena(0, 0, 0), euglena(260, -860, 0), euglena(1080, 760, 2), euglena(-300, -900, 1), euglena(560, -170, 4),
      sprite('hydra', 1.6, -600, 400, 0, { name: { en: 'Hydra (an animal of many cells)', id: 'Hydra (hewan bersel banyak)' }, nameOff: [250, 60], nameAt: [0, 1] }),
      sprite('rotifer', 0.512, 720, -720, 0.4, { name: { en: 'rotifer (tiny animal)', id: 'rotifera (hewan sangat kecil)' } }),
      sprite('amoeba', 0.25, 980, 120, 0, { name: { en: 'amoeba', id: 'amuba' } }),
      spirogyra(760, 820, 0.2), spirogyra(-260, 960, 1.9), spirogyra(1280, -1120, 2.6),
      diatom(420, 260, 0), diatom(1370, 480, 1), diatom(-560, 1250, 2.2),
      keratella(690, 400, 0.3), keratella(-1000, -800, 2),
      sprite('debris', 0.7, 700, 1650, 1.2), sprite('debris', 0.7, 1850, -330, 2.7),
    ],
    note: {
      en: 'Photographs of living things like those in pond water, taken from ponds, a lake, a river and a salt marsh. Each was cut out of its photograph and laid here at its true size; a real drop is seldom this crowded.',
      id: 'Foto makhluk hidup seperti yang ada di air kolam, diambil dari kolam, danau, sungai, dan rawa asin. Masing-masing dipotong dari fotonya dan diletakkan di sini dengan ukuran sebenarnya; setetes air sungguhan jarang seramai ini.',
    },
    credit: 'inat',
  },
};

export const CREDITS = {
  bcc: {
    text: { en: 'Photographs: Berkshire Community College Bioscience Image Library (public domain, CC0)', id: 'Foto: Berkshire Community College Bioscience Image Library (domain publik, CC0)' },
    href: 'https://www.flickr.com/photos/146824358@N03/',
  },
  inat: {
    text: { en: 'Photographs: “someplant” on iNaturalist (public domain, CC0)', id: 'Foto: “someplant” di iNaturalist (domain publik, CC0)' },
    href: 'https://www.inaturalist.org/observations/364732846',
  },
  cheek: {
    text: { en: 'Photograph: Daliasalloum, Wikimedia Commons (CC BY 4.0), cells cut out', id: 'Foto: Daliasalloum, Wikimedia Commons (CC BY 4.0), sel dipotong dari latarnya' },
    href: 'https://commons.wikimedia.org/wiki/File:Human_epithelial_cells_stained_with_methylene_blue_dye.jpg',
  },
};
