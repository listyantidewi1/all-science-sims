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
  mitosis: {
    name: { en: 'Onion root tip (mitosis)', id: 'Ujung akar bawang bombai (mitosis)' },
    z: 16, reach: 1000, blob: '#b4487e',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('mitosis-40', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('mitosis-100', 1.055, 0, 0, 0, { at: [2] }),
      sprite('mitosis-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, 360, { en: 'root cap', id: 'tudung akar' }, [0, 1]],
      [0, 60, { en: 'growing tip (meristem)', id: 'ujung tumbuh (meristem)' }, [0, 1, 2]],
      [-36, 4, { en: 'anaphase (separating chromosomes)', id: 'anafase (kromosom memisah)' }, [3]],
      [36, -40, { en: 'prophase (coiled chromosomes)', id: 'profase (kromosom memadat)' }, [3]],
      [-10, -14, { en: 'interphase nucleus', id: 'inti interfase' }, [3]],
      [25, 2, WALL, [3]],
    ],
    note: {
      en: 'Lengthwise cut through the growing tip of an onion root (Allium), stained so dividing chromosomes stand out in dark magenta. Switch up to 100× to see cells caught in prophase and anaphase.',
      id: 'Irisan membujur ujung tumbuh akar bawang bombai (Allium), diwarnai agar kromosom yang sedang membelah tampak ungu tua. Naikkan ke lensa 100× untuk melihat sel pada tahap profase dan anafase.',
    },
    credit: 'bcc',
  },
  'dicot-leaf': {
    name: { en: 'Dicot leaf, cut across', id: 'Daun dikotil, irisan melintang' },
    z: -24, reach: 1100, blob: '#4c9973',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('leaf-40', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('leaf-100', 1.055, 0, 0, 0, { at: [2] }),
      sprite('leaf-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [-60, 120, { en: 'midrib vein', id: 'tulang daun utama' }, [0, 1]],
      [0, -155, { en: 'upper epidermis', id: 'epidermis atas' }, [2]],
      [-110, -55, { en: 'palisade mesophyll', id: 'mesofil palisade' }, [2]],
      [110, 85, { en: 'spongy mesophyll', id: 'mesofil spons' }, [2]],
      [0, 165, { en: 'lower epidermis', id: 'epidermis bawah' }, [2]],
      [-10, -64, { en: 'upper epidermis', id: 'epidermis atas' }, [3]],
      [-24, -22, { en: 'palisade mesophyll', id: 'mesofil palisade' }, [3]],
      [20, 32, { en: 'spongy mesophyll', id: 'mesofil spons' }, [3]],
      [-14, 42, { en: 'air space', id: 'rongga udara' }, [3]],
      [4, 62, { en: 'lower epidermis', id: 'epidermis bawah' }, [3]],
    ],
    note: {
      en: 'Cross-sections of broad dicot leaves (privet at 4×–40×, lilac at 100×). Tall palisade cells near the sunlit upper surface trap light, while loose spongy cells below leave air spaces for gases.',
      id: 'Irisan melintang daun dikotil (Ligustrum pada 4×–40×, Syringa pada 100×). Sel palisade yang tegak di dekat permukaan atas menangkap cahaya, sedangkan sel spons yang longgar di bawahnya menyisakan rongga udara untuk pertukaran gas.',
    },
    credit: 'bcc',
  },
  stomata: {
    name: { en: 'Leaf stomata and guard cells', id: 'Stomata dan sel penjaga daun' },
    z: 44, reach: 600, blob: '#3e8e6e',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('stomata-100', 1.055, 0, 0, 0, { at: [0, 1, 2] }),
      sprite('stomata-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, -145, { en: 'epidermis', id: 'epidermis' }, [0, 1, 2]],
      [0, 60, { en: 'mesophyll', id: 'mesofil' }, [1, 2]],
      [54, 42, { en: 'guard cells (stoma)', id: 'sel penjaga (stomata)' }, [3]],
      [42, 6, { en: 'substomatal air space', id: 'ruang udara stomata' }, [3]],
      [-35, 18, { en: 'lower epidermis', id: 'epidermis bawah' }, [3]],
      [-56, -42, { en: 'spongy mesophyll', id: 'mesofil spons' }, [3]],
    ],
    note: {
      en: 'Cross-sections of leaf epidermis showing tiny pores (stomata) bordered by pairs of guard cells. At 100× you can see a stoma opening into an air chamber beneath the lower skin of a Ligustrum leaf.',
      id: 'Irisan melintang epidermis daun yang memperlihatkan pori kecil (stomata) yang diapit sepasang sel penjaga. Pada lensa 100× tampak stomata yang membuka ke ruang udara di bawah epidermis bawah daun Ligustrum.',
    },
    credit: 'bcc',
  },
  'monocot-stem': {
    name: { en: 'Corn stem, cut across (monocot)', id: 'Batang jagung (Zea), monokotil' },
    z: -32, reach: 1000, blob: '#7a5fa8',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('mstem-40', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('mstem-100', 1.055, 0, 0, 0, { at: [2] }),
      sprite('mstem-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, -340, { en: 'epidermis', id: 'epidermis' }, [0, 1]],
      [150, 80, { en: 'scattered vascular bundles', id: 'berkas pengangkut tersebar' }, [0, 1, 2]],
      [10, 22, { en: 'xylem vessel', id: 'pembuluh xilem' }, [3]],
      [-16, -24, { en: 'phloem', id: 'floem' }, [3]],
      [66, 4, { en: 'bundle sheath', id: 'seludang berkas' }, [3]],
      [-72, 18, { en: 'ground tissue', id: 'jaringan dasar' }, [3]],
    ],
    note: {
      en: 'Cross-sections of a corn stem (Zea mays). Unlike the dicot clover stem whose bundles form a ring, a monocot stem scatters its vascular bundles throughout the ground tissue.',
      id: 'Irisan melintang batang jagung (Zea mays). Berbeda dengan batang dikotil semanggi yang berkas pengangkutnya melingkar, batang monokotil memiliki berkas pengangkut yang tersebar di seluruh jaringan dasar.',
    },
    credit: 'bcc',
  },
  'dicot-root': {
    name: { en: 'Buttercup root, cut across (dicot)', id: 'Akar Ranunculus (dikotil), irisan melintang' },
    z: 22, reach: 900, blob: '#9c4c86',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('droot-40', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('droot-100', 1.055, 0, 0, 0, { at: [2] }),
      sprite('droot-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, 0, { en: 'central vascular cylinder', id: 'silinder pusat (stele)' }, [0, 1]],
      [-300, -120, { en: 'cortex', id: 'korteks' }, [0, 1, 2]],
      [115, -55, { en: 'vascular cylinder', id: 'silinder pusat' }, [2]],
      [-12, 0, { en: 'xylem (star shape)', id: 'xilem (bentuk bintang)' }, [3]],
      [28, -22, { en: 'phloem', id: 'floem' }, [3]],
      [58, 12, { en: 'endodermis', id: 'endodermis' }, [3]],
      [-74, -20, { en: 'cortex with starch grains', id: 'korteks berisi butir pati' }, [3]],
    ],
    note: {
      en: 'Cross-sections of a buttercup root (Ranunculus), a classic dicot root. Purple starch grains fill the cortex, and thick-walled red xylem forms a star right in the middle.',
      id: 'Irisan melintang akar Ranunculus, contoh khas akar dikotil. Butir pati berwarna ungu memenuhi korteks, dan pembuluh xilem berdinding tebal berwarna merah membentuk bintang tepat di tengah.',
    },
    credit: 'bcc',
  },
  'monocot-root': {
    name: { en: 'Corn root, cut across (monocot)', id: 'Akar jagung (Zea), monokotil' },
    z: -14, reach: 900, blob: '#489d8b',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('mroot-40', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('mroot-100', 1.055, 0, 0, 0, { at: [2] }),
      sprite('mroot-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, 0, { en: 'pith', id: 'empulur' }, [0, 1, 2]],
      [210, 0, { en: 'cortex', id: 'korteks' }, [1, 2]],
      [48, 0, { en: 'pith', id: 'empulur' }, [3]],
      [32, 42, { en: 'xylem vessel', id: 'pembuluh xilem' }, [3]],
      [-54, 6, { en: 'endodermis', id: 'endodermis' }, [3]],
      [-96, -20, { en: 'cortex', id: 'korteks' }, [3]],
    ],
    note: {
      en: 'Cross-sections of a corn root (Zea mays). Compare it with the dicot buttercup root: here a wide pith fills the centre, surrounded by a ring of large xylem vessels.',
      id: 'Irisan melintang akar jagung (Zea mays). Bandingkan dengan akar dikotil Ranunculus: di sini empulur yang lebar mengisi bagian tengah, dikelilingi cincin pembuluh xilem yang besar.',
    },
    credit: 'bcc',
  },
  'woody-stem': {
    name: { en: 'Woody stem with growth rings', id: 'Batang berkayu (lingkaran tahun)' },
    z: 38, reach: 1000, blob: '#2f8c7a',
    range: { 2: [-340, 340, -110, 110], 3: [-455, 455, -225, 225] },
    layers: [
      sprite('woody-40', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('woody-100', 1.055, 0, 0, 0, { at: [2, 3] }),
    ],
    labels: [
      [0, -180, { en: 'annual growth rings', id: 'lingkaran tahun' }, [0, 1]],
      [0, 480, { en: 'bark and phloem', id: 'kulit kayu dan floem' }, [0, 1]],
      [-420, -140, { en: 'pith', id: 'empulur' }, [2]],
      [-18, -32, { en: 'xylem vessels', id: 'pembuluh xilem' }, [2, 3]],
      [60, 62, { en: 'medullary ray', id: 'jari-jari empulur' }, [2, 3]],
      [-115, 20, { en: 'annual ring border', id: 'batas lingkaran tahun' }, [2, 3]],
    ],
    note: {
      en: 'Cross-sections of young woody tree stems (basswood at 4×–10×, tulip tree at 40×–100×). Each growing season adds a ring of wide spring xylem vessels followed by denser late-season wood.',
      id: 'Irisan melintang batang pohon berkayu muda (Tilia pada 4×–10×, Liriodendron pada 40×–100×). Setiap musim tumbuh menambah satu lingkaran pembuluh xilem besar yang diikuti kayu musim akhir yang lebih rapat.',
    },
    credit: 'bcc',
  },
  'skeletal-muscle': {
    name: { en: 'Skeletal (striated) muscle', id: 'Otot rangka (lurik)' },
    z: -28, reach: 1500, blob: '#d84f8e',
    range: { 3: [-190, 190, -75, 75] },
    layers: [
      { kind: 'repeat', file: 'skel-100', u: 0.522, at: [0, 1, 2] },
      sprite('skel-200', 0.527, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [88, 12, { en: 'striated muscle fibre', id: 'serat otot lurik' }, [3]],
      [74, -22, { en: 'peripheral nucleus', id: 'inti sel di tepi' }, [3]],
      [114, -46, { en: 'cross-striations', id: 'garis melintang (lurik)' }, [3]],
    ],
    note: {
      en: 'Teased skeletal muscle fibres stained pink and purple. Skeletal muscle cells are long parallel cylinders with dark-and-light stripes (striations) and many nuclei pushed to the edges. The low-power view repeats one photograph seamlessly.',
      id: 'Serat otot rangka yang diurai dan diwarnai merah muda dan ungu. Sel otot rangka berbentuk silinder panjang sejajar dengan garis gelap-terang (lurik) dan banyak inti di tepinya. Tampilan perbesaran rendah mengulang satu foto secara mulus.',
    },
    credit: 'bcc',
  },
  'cardiac-muscle': {
    name: { en: 'Cardiac (heart) muscle', id: 'Otot jantung' },
    z: 12, reach: 1500, blob: '#c74b78',
    range: { 3: [-55, 55, -1, 1] },
    layers: [
      { kind: 'repeat', file: 'cardiac-100', u: 0.522, at: [0, 1, 2] },
      sprite('cardiac-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [-18, -14, { en: 'branched cardiac fibre', id: 'serat otot jantung bercabang' }, [3]],
      [34, 24, { en: 'intercalated disc', id: 'diskus interkalaris' }, [3]],
      [-62, 16, { en: 'striations', id: 'garis lurik' }, [3]],
    ],
    note: {
      en: 'Heart muscle tissue (pink stain at 4×–40×, iron stain at 100×). Unlike skeletal muscle, cardiac fibres branch and meet at dark intercalated discs that pass the heartbeat signal from cell to cell.',
      id: 'Jaringan otot jantung (pewarna merah muda pada 4×–40×, pewarna besi pada 100×). Berbeda dengan otot rangka, serat otot jantung bercabang dan bertemu di diskus interkalaris gelap yang meneruskan sinyal detak antarsel.',
    },
    credit: 'bcc',
  },
  'smooth-muscle': {
    name: { en: 'Smooth muscle', id: 'Otot polos' },
    z: -48, reach: 1500, blob: '#c956a6',
    range: { 3: [-55, 55, -1, 1] },
    layers: [
      { kind: 'repeat', file: 'smooth-100', u: 0.261, at: [0, 1, 2] },
      sprite('smooth-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [-28, 6, { en: 'spindle-shaped cell', id: 'sel berbentuk gelendong' }, [3]],
      [22, -18, { en: 'central nucleus', id: 'inti di tengah sel' }, [3]],
    ],
    note: {
      en: 'Smooth muscle from an internal organ wall. Its tapered, spindle-shaped cells have a single central nucleus and no cross-striations. Compare it with skeletal and cardiac muscle.',
      id: 'Otot polos dari dinding organ dalam. Selnya runcing berbentuk gelendong dengan satu inti di tengah dan tanpa garis lurik. Bandingkan dengan otot rangka dan otot jantung.',
    },
    credit: 'bcc',
  },
  'compact-bone': {
    name: { en: 'Compact bone (osteons)', id: 'Tulang kompak (osteon)' },
    z: 52, reach: 1000, blob: '#8e8a72',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('bone-40', 2.637, 0, 0, 0, { at: [0, 1] }),
      sprite('bone-100', 1.055, 0, 0, 0, { at: [2] }),
      sprite('bone-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, -40, { en: 'osteons (Haversian systems)', id: 'osteon (sistem Havers)' }, [0, 1]],
      [90, -18, { en: 'central canal', id: 'saluran Havers' }, [2]],
      [-115, -35, { en: 'osteon', id: 'osteon' }, [2]],
      [0, -46, { en: 'central (Haversian) canal', id: 'saluran Havers (pusat)' }, [3]],
      [-40, 12, { en: 'osteocyte lacuna', id: 'lakuna (ruang osteosit)' }, [3]],
      [34, -8, { en: 'concentric lamellae', id: 'lamela konsentris' }, [3]],
      [10, 20, { en: 'canaliculi', id: 'kanalikuli' }, [3]],
    ],
    note: {
      en: 'Thinly ground slice of human compact bone. Hard bone is built from cylinders called osteons around central blood-vessel canals, with bone cells tucked inside dark oval spaces (lacunae).',
      id: 'Irisan tipis tulang kompak manusia yang diasah. Tulang keras tersusun dari silinder bernama osteon yang mengelilingi saluran pembuluh darah (saluran Havers), dengan sel tulang di dalam ruang gelap bernama lakuna.',
    },
    credit: 'bcc',
  },
  cartilage: {
    name: { en: 'Hyaline cartilage', id: 'Tulang rawan hialin' },
    z: -8, reach: 650, blob: '#d876a2',
    range: { 2: [-340, 340, -110, 110], 3: [-190, 190, -75, 75] },
    layers: [
      sprite('cart-100', 1.055, 0, 0, 0, { at: [0, 1, 2] }),
      sprite('cart-200', 0.527, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, 10, { en: 'hyaline cartilage', id: 'tulang rawan hialin' }, [0, 1, 2]],
      [-12, 18, { en: 'chondrocyte in lacuna', id: 'kondrosit dalam lakuna' }, [3]],
      [42, -16, { en: 'cartilage matrix', id: 'matriks tulang rawan' }, [3]],
      [-18, -55, { en: 'perichondrium', id: 'perikondrium' }, [3]],
    ],
    note: {
      en: 'Cross-section of hyaline cartilage, the smooth flexible tissue that cushions joints and shapes the windpipe. Cartilage cells (chondrocytes) sit inside pale pockets called lacunae.',
      id: 'Irisan melintang tulang rawan hialin, jaringan halus dan lentur yang melapisi sendi serta membentuk cincin trakea. Sel tulang rawan (kondrosit) berada di dalam rongga pucat bernama lakuna.',
    },
    credit: 'bcc',
  },
  trachea: {
    name: { en: 'Ciliated airway lining (trachea)', id: 'Epitel bersilia saluran napas (trakea)' },
    z: 30, reach: 650, blob: '#d45588',
    range: { 2: [-340, 340, -110, 110], 3: [-190, 190, -75, 75] },
    layers: [
      sprite('trachea-100', 1.055, 0, 0, 0, { at: [0, 1, 2] }),
      sprite('trachea-200', 0.527, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [0, -105, { en: 'ciliated airway lining', id: 'epitel bersilia' }, [0, 1, 2]],
      [0, 40, { en: 'connective tissue', id: 'jaringan ikat' }, [1, 2]],
      [-68, -16, { en: 'cilia', id: 'silia' }, [3]],
      [-32, 0, { en: 'columnar epithelium', id: 'epitel silindris' }, [3]],
      [74, 10, { en: 'hyaline cartilage', id: 'tulang rawan hialin' }, [3]],
    ],
    note: {
      en: 'Cross-section of a mammalian windpipe (trachea). At 100× you can spot the fringe of microscopic hairs (cilia) that sweep mucus and dust up and out of the lungs.',
      id: 'Irisan melintang batang tenggorok (trakea) mamalia. Pada lensa 100× tampak deretan rambut mikroskopis (silia) yang menyapu lendir dan debu keluar dari paru-paru.',
    },
    credit: 'bcc',
  },
  'motor-neuron': {
    name: { en: 'Spinal cord motor neuron', id: 'Neuron motorik sumsum tulang belakang' },
    z: -36, reach: 650, blob: '#8e68a8',
    range: { 2: [-340, 340, -110, 110], 3: [-55, 55, -1, 1] },
    layers: [
      sprite('neuron-100', 1.055, 0, 0, 0, { at: [0, 1, 2] }),
      sprite('neuron-400', 0.264, 0, 0, 0, { at: [3] }),
    ],
    labels: [
      [30, 50, { en: 'motor neuron', id: 'neuron motorik' }, [0, 1, 2]],
      [-16, 4, { en: 'cell body (soma)', id: 'badan sel (soma)' }, [3]],
      [-8, -4, { en: 'nucleus & nucleolus', id: 'inti sel & nukleolus' }, [3]],
      [-72, -10, { en: 'dendrite', id: 'dendrit' }, [3]],
      [74, 30, { en: 'glial cell nucleus', id: 'inti sel glia' }, [3]],
    ],
    note: {
      en: 'Smear from spinal cord grey matter stained violet. The large star-shaped motor neuron has long branches (dendrites and axon) that carry electrical messages, surrounded by tiny dark nuclei of support (glial) cells.',
      id: 'Apusan materi kelabu sumsum tulang belakang yang diwarnai ungu. Neuron motorik besar berbentuk bintang memiliki juluran panjang (dendrit dan akson) penghantar impuls listrik, dikelilingi inti kecil sel pendukung (glia).',
    },
    credit: 'bcc',
  },
  adipose: {
    name: { en: 'Adipose (fat) tissue', id: 'Jaringan lemak (adiposa)' },
    z: 8, reach: 1500, blob: '#e5b8c2',
    layers: [
      { kind: 'repeat', file: 'adipose-400', u: 0.130 },
    ],
    labels: [
      [0, 0, { en: 'fat droplet inside adipocyte', id: 'tetes lemak dalam sel adiposa' }, [2, 3]],
      [42, 22, { en: 'cell boundary and nucleus', id: 'batas sel dan inti sel' }, [3]],
    ],
    note: {
      en: 'Stained adipose (fat) tissue. Each large cell is almost completely filled by a clear droplet of stored fat, pushing the cytoplasm and nucleus into a thin pink ring at the rim. The sheet repeats one photograph seamlessly.',
      id: 'Jaringan lemak (adiposa) yang diwarnai. Setiap sel besar hampir seluruhnya diisi tetes lemak bening, mendorong sitoplasma dan inti sel menjadi cincin tipis merah muda di tepi. Lembarannya mengulang satu foto secara mulus.',
    },
    credit: 'bcc',
  },
  bacteria: {
    name: { en: 'Bacteria, Gram stain (Streptococcus)', id: 'Bakteri, pewarnaan Gram (Streptococcus)' },
    z: -54, reach: 1500, blob: '#7a3eb1',
    layers: [
      { kind: 'repeat', file: 'bacteria-gram', u: 0.085 },
    ],
    labels: [
      [0, 0, { en: 'Gram-positive cocci (~1 µm)', id: 'kokus Gram-positif (~1 µm)' }, [3]],
    ],
    note: {
      en: 'Gram-stained Streptococcus pneumoniae bacteria. Purple Gram-positive spheres (cocci) are only about 1 µm across — roughly seven times smaller than a red blood cell — so you need the 40× or 100× oil lens to see pairs and short chains clearly. The smear repeats one photograph seamlessly.',
      id: 'Bakteri Streptococcus pneumoniae dengan pewarnaan Gram. Sel bulat (kokus) Gram-positif berwarna ungu ini lebarnya hanya sekitar 1 µm — kira-kira tujuh kali lebih kecil daripada sel darah merah — jadi kamu perlu lensa 40× atau 100× minyak imersi agar pasangan dan rantai pendeknya tampak jelas. Apusannya mengulang satu foto secara mulus.',
    },
    credit: 'cdc',
  },
};

export const SLIDE_GROUPS = [
  {
    label: { en: 'Basics & Plants', id: 'Dasar & Tumbuhan' },
    slides: ['letter', 'onion', 'mitosis', 'stem', 'monocot-stem', 'woody-stem', 'dicot-leaf', 'stomata', 'dicot-root', 'monocot-root'],
  },
  {
    label: { en: 'Animal Cells & Tissues', id: 'Sel & Jaringan Hewan' },
    slides: ['blood', 'cheek', 'skeletal-muscle', 'cardiac-muscle', 'smooth-muscle', 'compact-bone', 'cartilage', 'trachea', 'motor-neuron', 'adipose'],
  },
  {
    label: { en: 'Microorganisms', id: 'Mikroorganisme' },
    slides: ['paramecium', 'pondwater', 'bacteria'],
  },
];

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
  cdc: {
    text: { en: 'Photograph: Arnold Kaufman, CDC Public Health Image Library #21340 (public domain, CC0)', id: 'Foto: Arnold Kaufman, CDC Public Health Image Library #21340 (domain publik, CC0)' },
    href: 'https://commons.wikimedia.org/wiki/File:Gram_stain_of_Streptococcus_pneumoniae.jpg',
  },
};
