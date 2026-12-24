// Notes, chord names and frequencies. A note is a number: how many semitones it lies above the C in the middle of a piano.

/** Twenty keys: C (0) to the G above the next C (19). */
export const COUNT = 20;
/** Equal temperament, A = 440 Hz: every semitone multiplies the frequency by the twelfth root of 2. */
export const hz = (n) => 440 * 2 ** ((n - 9) / 12);
export const isBlack = (n) => [1, 3, 6, 8, 10].includes(n % 12);

const LETTERS = 'CDEFGAB', PLACE = [0, 2, 4, 5, 7, 9, 11];
const SHARP = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const FLAT = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
const ROOTS = { // the names musicians usually give to a chord on each key
  major: ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'],
  minor: ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'],
  dim: ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'],
};
/** steps: semitones above the root; letters: how many letters further the name of each note is; sign: as in song books. */
export const KINDS = {
  major: { steps: [0, 4, 7], letters: [0, 2, 4], roots: 'major', sign: '' },
  minor: { steps: [0, 3, 7], letters: [0, 2, 4], roots: 'minor', sign: 'm' },
  dim: { steps: [0, 3, 6], letters: [0, 2, 4], roots: 'dim', sign: 'dim' },
  aug: { steps: [0, 4, 8], letters: [0, 2, 4], roots: 'major', sign: 'aug' },
  7: { steps: [0, 4, 7, 10], letters: [0, 2, 4, 6], roots: 'major', sign: '7' },
  maj7: { steps: [0, 4, 7, 11], letters: [0, 2, 4, 6], roots: 'major', sign: 'maj7' },
  m7: { steps: [0, 3, 7, 10], letters: [0, 2, 4, 6], roots: 'minor', sign: 'm7' },
  m7b5: { steps: [0, 3, 6, 10], letters: [0, 2, 4, 6], roots: 'dim', sign: 'm7♭5' },
  dim7: { steps: [0, 3, 6, 9], letters: [0, 2, 4, 6], roots: 'dim', sign: 'dim7' },
  add9: { steps: [0, 2, 4, 7], letters: [0, 1, 2, 4], roots: 'major', sign: 'add9' },
  sus4: { steps: [0, 5, 7], letters: [0, 3, 4], roots: 'major', sign: 'sus4' },
  sus2: { steps: [0, 2, 7], letters: [0, 1, 4], roots: 'major', sign: 'sus2' },
  6: { steps: [0, 4, 7, 9], letters: [0, 2, 4, 5], roots: 'major', sign: '6' },
};
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

/** The chord that these keys make: { root (0..11), rootName, kind, turned (the root is not the lowest note), names }; null if it has no common name. */
export function chordOf(keys) {
  const list = [...keys].sort((a, b) => a - b), classes = [...new Set(list.map((n) => n % 12))];
  if (classes.length < 3) return null;
  for (const [i, root] of classes.entries()) { // the lowest note first
    const steps = classes.map((c) => (c - root + 12) % 12).sort((a, b) => a - b);
    const kind = Object.keys(KINDS).find((k) => same(KINDS[k].steps, steps) && (i === 0 || !['sus2', '6', 'aug', 'dim7'].includes(k)));
    if (!kind) continue;
    const { letters, roots } = KINDS[kind], rootName = ROOTS[roots][root], names = {};
    KINDS[kind].steps.forEach((s, j) => { names[(root + s) % 12] = spell((root + s) % 12, LETTERS[(LETTERS.indexOf(rootName[0]) + letters[j]) % 7]); });
    return { root, rootName, kind, turned: i > 0, names };
  }
  return null;
}
/** The name of a black key that fits the chord: with this letter, one sharp or flat. White keys always keep the name that is written on them. */
function spell(note, letter) {
  const off = ((note - PLACE[LETTERS.indexOf(letter)] + 18) % 12) - 6;
  if (!isBlack(note)) return SHARP[note];
  return off === 1 ? `${letter}♯` : off === -1 ? `${letter}♭` : SHARP[note];
}
/** 'E♭'; without a chord a black key has the more usual of its two names. */
export const nameOf = (n, chord) => chord?.names[n % 12] ?? ([3, 10].includes(n % 12) ? FLAT : SHARP)[n % 12];
export const bothNames = (n) => [SHARP[n % 12], FLAT[n % 12]];
/** 'E♭' as do re mi, with do = C: 'mi♭'. */
export const solfa = (name, lang) => ({ C: 'do', D: 're', E: 'mi', F: 'fa', G: 'sol', A: 'la', B: lang === 'id' ? 'si' : 'ti' })[name[0]] + name.slice(1);
/** Semitones from each key to the next one. */
export const gaps = (keys) => keys.slice(1).map((n, i) => n - keys[i]);
