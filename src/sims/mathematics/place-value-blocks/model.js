// Places from left to right, and how a number is said in words.
export const PLACES = [
  { value: 1000, color: '#7c3aed', one: { en: 'thousand', id: 'ribuan' }, many: { en: 'thousands', id: 'ribuan' } },
  { value: 100, color: '#1d5fd0', one: { en: 'hundred', id: 'ratusan' }, many: { en: 'hundreds', id: 'ratusan' } },
  { value: 10, color: '#b45309', one: { en: 'ten', id: 'puluhan' }, many: { en: 'tens', id: 'puluhan' } },
  { value: 1, color: '#15803d', one: { en: 'one', id: 'satuan' }, many: { en: 'ones', id: 'satuan' } },
];
export const MOST = 19; // blocks in one place: nine that may stay and ten that can be traded
export const LARGEST = 9999;

/** counts: how many blocks lie in each place, [thousands, hundreds, tens, ones]. */
export const valueOf = (counts) => counts.reduce((sum, n, p) => sum + n * PLACES[p].value, 0);
export const blocksOf = (counts) => counts.reduce((sum, n) => sum + n, 0);
/** One digit in every place, so that the number can be written down. */
export const isNeat = (counts) => counts.every((n) => n < 10);
/** The first place that is in use, from the left. For an empty mat the ones. */
export const firstPlace = (counts) => { const p = counts.findIndex((n) => n > 0); return p < 0 ? 3 : p; };

const EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const ID = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];

function english(n) {
  if (n < 20) return EN[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${EN[n % 10]}` : '');
  const big = n < 1000 ? 100 : 1000;
  return `${english(Math.floor(n / big))} ${big === 100 ? 'hundred' : 'thousand'}${n % big ? ` ${english(n % big)}` : ''}`;
}
function indonesian(n) {
  if (n < 12) return ID[n];
  if (n < 20) return `${ID[n - 10]} belas`;
  for (const [big, word] of [[1000, 'ribu'], [100, 'ratus'], [10, 'puluh']]) {
    if (n >= big) return `${n < 2 * big && big > 10 ? `se${word}` : `${indonesian(Math.floor(n / big))} ${word}`}${n % big ? ` ${indonesian(n % big)}` : ''}`;
  }
  return '';
}
export const inWords = (n, lang) => (lang === 'id' ? indonesian(n) : english(n));
