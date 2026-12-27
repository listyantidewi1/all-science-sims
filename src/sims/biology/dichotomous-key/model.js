// Twelve organisms and the features a key may ask about.
export const ORGANISMS = [
  { id: 'frog',      name: { en: 'Frog',        id: 'Katak' },         group: { en: 'amphibian', id: 'amfibi' },        traits: ['animal', 'backbone', 'legs', 'moistSkin'] },
  { id: 'snake',     name: { en: 'Snake',       id: 'Ular' },          group: { en: 'reptile', id: 'reptil' },          traits: ['animal', 'backbone', 'scales'] },
  { id: 'sparrow',   name: { en: 'Sparrow',     id: 'Burung gereja' }, group: { en: 'bird', id: 'burung' },             traits: ['animal', 'backbone', 'feathers', 'legs', 'wings'] },
  { id: 'cat',       name: { en: 'Cat',         id: 'Kucing' },        group: { en: 'mammal', id: 'mamalia' },          traits: ['animal', 'backbone', 'fur', 'milk', 'legs'] },
  { id: 'shark',     name: { en: 'Shark',       id: 'Hiu' },           group: { en: 'fish', id: 'ikan' },               traits: ['animal', 'backbone', 'scales', 'gills', 'aquatic'] },
  { id: 'dolphin',   name: { en: 'Dolphin',     id: 'Lumba-lumba' },   group: { en: 'mammal', id: 'mamalia' },          traits: ['animal', 'backbone', 'milk', 'aquatic'] },
  { id: 'butterfly', name: { en: 'Butterfly',   id: 'Kupu-kupu' },     group: { en: 'insect', id: 'serangga' },         traits: ['animal', 'legs', 'sixLegs', 'wings', 'exoskeleton'] },
  { id: 'spider',    name: { en: 'Spider',      id: 'Laba-laba' },     group: { en: 'arachnid', id: 'arakhnida' },      traits: ['animal', 'legs', 'eightLegs', 'exoskeleton'] },
  { id: 'earthworm', name: { en: 'Earthworm',   id: 'Cacing tanah' },  group: { en: 'annelid worm', id: 'cacing gelang' }, traits: ['animal', 'segments', 'moistSkin'] },
  { id: 'mushroom',  name: { en: 'Mushroom',    id: 'Jamur' },         group: { en: 'fungus', id: 'fungi' },            traits: ['spores'] },
  { id: 'fern',      name: { en: 'Fern',        id: 'Paku-pakuan' },   group: { en: 'fern (plant)', id: 'tumbuhan paku' }, traits: ['green', 'spores'] },
  { id: 'mango',     name: { en: 'Mango tree',  id: 'Pohon mangga' },  group: { en: 'flowering plant', id: 'tumbuhan berbunga' }, traits: ['green', 'flowers'] },
];
/** A visitor that the key was not made for. */
export const VISITOR = { id: 'bat', name: { en: 'Bat', id: 'Kelelawar' }, group: { en: 'mammal', id: 'mamalia' }, traits: ['animal', 'backbone', 'fur', 'milk', 'legs', 'wings'] };
export const QUESTIONS = [
  { key: 'animal',      en: 'Does it move from place to place by itself?',          id: 'Apakah ia bergerak berpindah tempat sendiri?' },
  { key: 'backbone',    en: 'Does it have a backbone?',                               id: 'Apakah ia punya tulang belakang?' },
  { key: 'feathers',    en: 'Is its body covered in feathers?',                       id: 'Apakah tubuhnya ditutupi bulu seperti burung?' },
  { key: 'fur',         en: 'Is its body covered in fur or hair?',                    id: 'Apakah tubuhnya ditutupi rambut?' },
  { key: 'milk',        en: 'Does it feed its young with milk?',                      id: 'Apakah ia menyusui anaknya?' },
  { key: 'scales',      en: 'Is its body covered in scales?',                         id: 'Apakah tubuhnya ditutupi sisik?' },
  { key: 'gills',       en: 'Does it breathe with gills all its life?',               id: 'Apakah ia bernapas dengan insang seumur hidup?' },
  { key: 'aquatic',     en: 'Does it live in water all its life?',                    id: 'Apakah ia hidup di air seumur hidup?' },
  { key: 'legs',        en: 'Does it have legs?',                                     id: 'Apakah ia punya kaki?' },
  { key: 'sixLegs',     en: 'Does it have exactly six legs?',                         id: 'Apakah kakinya tepat enam?' },
  { key: 'eightLegs',   en: 'Does it have eight legs?',                               id: 'Apakah kakinya delapan?' },
  { key: 'wings',       en: 'Does it have wings?',                                    id: 'Apakah ia punya sayap?' },
  { key: 'exoskeleton', en: 'Does it have a hard outer skeleton?',                    id: 'Apakah ia punya rangka luar yang keras?' },
  { key: 'segments',    en: 'Is its body made of many rings (segments)?',             id: 'Apakah tubuhnya beruas-ruas?' },
  { key: 'moistSkin',   en: 'Does it have smooth, moist skin?',                       id: 'Apakah kulitnya licin dan lembap?' },
  { key: 'green',       en: 'Is it green and makes its own food from sunlight?',     id: 'Apakah ia hijau dan membuat makanan sendiri dari cahaya matahari?' },
  { key: 'flowers',     en: 'Does it make flowers and fruit?',                        id: 'Apakah ia berbunga dan berbuah?' },
  { key: 'spores',      en: 'Does it spread by tiny spores?',                         id: 'Apakah ia menyebar dengan spora?' },
];
export const Q = (key) => QUESTIONS.find((q) => q.key === key);
export const ORG = (id) => id === 'bat' ? VISITOR : ORGANISMS.find((o) => o.id === id);
export const has = (org, key) => org.traits.includes(key);

// The key of the first part, written for exactly these twelve.
const q = (key, yes, no) => ({ q: key, yes, no });
export const KEY = q('animal',
  q('backbone',
    q('feathers', 'sparrow',
      q('milk', q('aquatic', 'dolphin', 'cat'),
        q('scales', q('gills', 'shark', 'snake'), 'frog'))),
    q('legs', q('sixLegs', 'butterfly', 'spider'), 'earthworm')),
  q('green', q('flowers', 'mango', 'fern'), 'mushroom'));
// Which organism has which number in the collection, so that a class can compare the same one.
export const NUMBERS = ['cat', 'fern', 'shark', 'spider', 'frog', 'mango', 'earthworm', 'dolphin', 'snake', 'mushroom', 'sparrow', 'butterfly', 'bat'];

export const under = (node) => typeof node === 'string' ? [node] : [...under(node.yes), ...under(node.no)];
/** Follows the key with the given answers (true for yes). `wrong` is the first answer that does not fit the organism, or -1. */
export function follow(id, answers) {
  let node = KEY; const asked = [];
  for (const yes of answers) { if (typeof node === 'string') break; asked.push({ q: node.q, yes }); node = yes ? node.yes : node.no; }
  return { node, asked, done: typeof node === 'string', wrong: asked.findIndex((a) => has(ORG(id), a.q) !== a.yes) };
}

// A key under construction: a group { ids } or a question { q, yes, no }.
export const start = () => ({ ids: ORGANISMS.map((o) => o.id) });
export const clone = (n) => n.ids ? { ids: [...n.ids] } : { q: n.q, yes: clone(n.yes), no: clone(n.no) };
export const groups = (n) => n.ids ? [n] : [...groups(n.yes), ...groups(n.no)];
/** Splits a group in place. Returns false when all of its members give the same answer. */
export function split(group, key) {
  const yes = group.ids.filter((id) => has(ORG(id), key)), no = group.ids.filter((id) => !has(ORG(id), key));
  if (!yes.length || !no.length) return false;
  Object.assign(group, { q: key, yes: { ids: yes }, no: { ids: no } }); delete group.ids; return true;
}
/** Number of questions, the longest way to a name and the mean way over all organisms. */
export function measure(tree) {
  const ways = []; let questions = 0;
  (function walk(n, depth) { if (n.ids) ways.push(...n.ids.map(() => depth)); else { questions++; walk(n.yes, depth + 1); walk(n.no, depth + 1); } })(tree, 0);
  return { questions, longest: Math.max(...ways), mean: ways.reduce((a, b) => a + b, 0) / ways.length, complete: groups(tree).every((g) => g.ids.length === 1) };
}
