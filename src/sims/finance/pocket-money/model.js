// The money of the sim: whole rupiah, counted piece by piece, so that nothing is ever lost or made.
// 100,000 down to 2,000 are notes, 1,000 and 500 are coins. (There is a note of Rp 1,000 too, and there are smaller coins.)
export const PIECES = [100000, 50000, 20000, 10000, 5000, 2000, 1000, 500];
export const STEP = 500;
export const isCoin = (v) => v <= 1000;
/** What a note or coin can be changed into. */
export const SMALLER = { 100000: [50000, 50000], 50000: [20000, 20000, 10000], 20000: [10000, 10000], 10000: [5000, 5000], 5000: [2000, 2000, 1000], 2000: [1000, 1000], 1000: [500, 500] };
export const JARS = ['save', 'spend', 'share'];

/** What Sari can pay for every week, with the jar it is paid from. */
export const ITEMS = [
  { key: 'angkot', price: 3000, jar: 'spend', name: { en: 'Minibus (angkot), one ride', id: 'Naik angkot, sekali jalan' } },
  { key: 'snack', price: 5000, jar: 'spend', name: { en: 'Snack at school', id: 'Jajan di sekolah' } },
  { key: 'tea', price: 3000, jar: 'spend', name: { en: 'Iced tea', id: 'Es teh' } },
  { key: 'pencil', price: 2500, jar: 'spend', name: { en: 'Pencil', id: 'Pensil' } },
  { key: 'copy', price: 500, jar: 'spend', name: { en: 'Photocopy, one sheet', id: 'Fotokopi, satu lembar' } },
  { key: 'stickers', price: 4000, jar: 'spend', name: { en: 'Stickers, one sheet', id: 'Stiker, satu lembar' } },
  { key: 'charity', price: 1000, jar: 'share', name: { en: 'Charity box', id: 'Kotak amal' } },
];
export const MOST = 10; // of one thing in a week
export const GOALS = [
  { key: 'game', price: 45000, name: { en: 'Wooden board game', id: 'Ular tangga kayu' }, the: { en: 'the board game', id: 'ular tangga kayu' } },
  { key: 'ball', price: 60000, name: { en: 'Football', id: 'Bola sepak' }, the: { en: 'the football', id: 'bola sepak' } },
  { key: 'bag', price: 120000, name: { en: 'School bag', id: 'Tas sekolah' }, the: { en: 'the school bag', id: 'tas sekolah' } },
];

export const sum = (list) => list.reduce((s, v) => s + v, 0);
/** An amount in as few notes and coins as possible. */
export function count(amount) {
  const out = [];
  let left = amount;
  for (const v of PIECES) while (left >= v) { out.push(v); left -= v; }
  return out;
}
/** Pocket money as it is handed out: with some small money, so that it can be shared out. */
export const mixed = (amount) => (amount < 10000 ? count(amount) : [...count(amount - 10000).flatMap((v) => (v > 50000 ? SMALLER[v] : [v])), 5000, 2000, 2000, 1000]);
/** Takes `amount` out of a heap: with the pieces that are there if they fit, else the heap is changed first. */
export function take(heap, amount) {
  const total = sum(heap), want = Math.min(amount, total);
  if (heap.length <= 14) {
    for (let set = 0; set < 1 << heap.length; set++) {
      let s = 0;
      for (let i = 0; i < heap.length; i++) if (set & (1 << i)) s += heap[i];
      if (s === want) return { taken: heap.filter((v, i) => set & (1 << i)), left: heap.filter((v, i) => !(set & (1 << i))) };
    }
  }
  return { taken: count(want), left: count(total - want) };
}

/** Sari's money. Every rupiah she got is on the table, in a jar or paid. */
export function bank(pocket = 50000) {
  const b = {
    pocket, week: 1, past: 0, paid: 0,
    table: mixed(pocket),
    now: { save: [], spend: [], share: [] }, // put into the jars this week
    old: { save: [], spend: [], share: [] }, // from the weeks before
    in: (jar) => sum(b.now[jar]) + sum(b.old[jar]),
    received: () => b.past + b.pocket,
    jars: () => JARS.reduce((s, j) => s + b.in(j), 0),
    /** Puts `amount` of this week's money into a jar. What is missing on the table comes out of the Spend jar. Returns what is in it then. */
    plan(jar, amount) {
      const want = Math.max(0, Math.round(amount / STEP) * STEP), is = sum(b.now[jar]);
      if (want < is) { const { taken, left } = take(b.now[jar], is - want); b.now[jar] = left; b.table = tidy([...b.table, ...taken]); }
      if (want > is) {
        const lacking = want - is - sum(b.table);
        if (lacking > 0 && jar !== 'spend') { const { taken, left } = take(b.now.spend, lacking); b.now.spend = left; b.table.push(...taken); }
        const { taken, left } = take(b.table, want - is);
        b.now[jar] = sortDown([...b.now[jar], ...taken]); b.table = left;
      }
      return sum(b.now[jar]);
    },
    setPocket(v) {
      const change = v - b.pocket;
      b.pocket = v;
      if (!b.now.save.length && !b.now.spend.length && !b.now.share.length) { b.table = mixed(v); return; }
      if (change >= 0) { b.table = tidy([...b.table, ...count(change)]); return; }
      let less = -change;
      for (const heap of ['table', 'spend', 'share', 'save']) {
        const from = heap === 'table' ? b.table : b.now[heap], { taken, left } = take(from, less);
        less -= sum(taken);
        if (heap === 'table') b.table = left; else b.now[heap] = left;
      }
    },
    /** Pays the list (and the goal) and lets the next week begin with the same plan. Returns what is missing, if something is. */
    next(cost, goal = 0) {
      const rest = sum(b.table);
      if (cost.spend > b.in('spend') + rest) return { jar: 'spend', missing: cost.spend - b.in('spend') - rest };
      if (cost.share > b.in('share')) return { jar: 'share', missing: cost.share - b.in('share') };
      if (goal > b.in('save')) return { jar: 'save', missing: goal - b.in('save') };
      b.now.spend = [...b.now.spend, ...b.table]; b.table = [];
      const plan = {}, pay = { save: goal, spend: cost.spend, share: cost.share };
      for (const j of JARS) {
        plan[j] = sum(b.now[j]);
        const all = [...b.old[j], ...b.now[j]];
        b.old[j] = pay[j] ? count(sum(all) - pay[j]) : all;
        b.paid += pay[j];
        b.now[j] = count(plan[j]);
      }
      b.past += b.pocket; b.week++;
      return { rest };
    },
    /** Back to the first week, with the same plan. */
    first() { b.week = 1; b.past = b.paid = 0; for (const j of JARS) b.old[j] = []; },
    /** In which week is there enough for the first time, if the same amount went into Save every week? 0 if that does not hold now. */
    weeksFor: (price) => (b.in('save') >= price && sum(b.old.save) < price && sum(b.old.save) === (b.week - 1) * sum(b.now.save) ? b.week : 0),
  };
  return b;
}
const sortDown = (list) => list.sort((a, b) => b - a);
/** Not more on the table than fits. */
const tidy = (list) => (list.length > 12 ? count(sum(list)) : sortDown(list));
