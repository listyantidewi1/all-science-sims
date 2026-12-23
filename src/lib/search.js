import { SUBJECT_BY_ID } from '../catalog/subjects.js';
import { KEYWORDS, TERM_ORDER } from '../catalog/keywords.js';

/** Lower case, no accents or punctuation, subscripts as plain digits: "CO₂" → "co2", "Newton's" → "newtons". */
export function normalize(text) {
  return String(text).normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const FILLER = new Set(('a an and at by do does for from how in is of on or the to what why work works '
  + 'apa atau bagaimana cara dan dari dengan di itu ke kerja mengapa pada tentang untuk yang').split(' '));

/** The order of each textbook term's own list, by normalized term. */
const ORDER = new Map([...TERM_ORDER].map(([term, keys]) => [normalize(term), keys]));

const cache = new Map();
function fieldsOf(sim) {
  if (!cache.has(sim)) {
    const terms = (KEYWORDS[`${sim.subject}/${sim.id}`] || []).map(normalize);
    const title = normalize(`${sim.title.en} | ${sim.title.id} | ${sim.id}`);
    const subject = SUBJECT_BY_ID[sim.subject].name;
    cache.set(sim, {
      title,
      terms,
      strong: `${title} ${terms.join(' ')} ${normalize((sim.topics || []).join(' '))}`,
      all: `${title} ${terms.join(' ')} ${normalize([...(sim.topics || []), sim.description.en, sim.description.id, subject.en, subject.id].join(' '))}`,
    });
  }
  return cache.get(sim);
}

/** 2 if `text` has `word` as a whole word, 1 if a word starts with it (or, for longer words, contains it), else 0. */
function has(text, word) {
  if (` ${text} `.includes(` ${word} `)) return 2;
  return ` ${text}`.includes(` ${word}`) || (word.length >= 4 && text.includes(word)) ? 1 : 0;
}
/** The weakest of the words' matches: 0 if one is missing. */
const allIn = (text, words) => Math.min(...words.map((w) => has(text, w)));

/**
 * Sims that match a query, best first. Every word has to occur somewhere in the
 * sim's titles, descriptions, topics or textbook terms, in either language and in
 * any order. If no sim has them all, the ones that share the most words with the
 * query are returned with `near: true`.
 */
export function searchSims(sims, query) {
  const q = normalize(query);
  if (!q) return { hits: [], near: false };
  const every = q.split(' ');
  const words = every.filter((w) => !FILLER.has(w));
  if (!words.length) words.push(...every);

  // Textbook terms that hold all the words, with the sims each lists best first.
  const lists = [...ORDER].filter(([term]) => allIn(term, words) === 2).map(([, keys]) => keys);
  const scored = [];
  for (const sim of sims) {
    const f = fieldsOf(sim);
    const places = lists.map((keys) => keys.indexOf(`${sim.subject}/${sim.id}`)).filter((i) => i >= 0);
    // A step of 10 for where the words were found, 1 for whole words, a fraction for the place in a term's list.
    const step = allIn(f.title, [q]) === 2 ? 5 : places.length ? 4 : allIn(f.title, words) ? 3 : allIn(f.strong, words) ? 2 : allIn(f.all, words) ? 1 : 0;
    if (!step) continue;
    const whole = allIn([, f.all, f.strong, f.title, '', f.title][step], step === 5 ? [q] : words) === 2 ? 1 : 0;
    scored.push({ sim, score: step * 10 + whole - (places.length ? Math.min(...places) / 100 : 0.5) });
  }
  if (scored.length) return { hits: rank(scored), near: false };

  const long = words.filter((w) => w.length >= 3);
  if (long.length > 1) {
    for (const sim of sims) {
      const score = long.filter((w) => has(fieldsOf(sim).strong, w)).length;
      if (score) scored.push({ sim, score });
    }
  }
  const best = Math.max(0, ...scored.map((s) => s.score));
  return { hits: rank(scored.filter((s) => s.score === best)).slice(0, 24), near: scored.length > 0 };
}

function rank(scored) {
  return scored.sort((a, b) => b.score - a.score).map((s) => s.sim); // sort is stable: catalog order breaks ties
}
