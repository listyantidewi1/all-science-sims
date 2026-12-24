import en from './en.json';
import id from './id.json';

const dictionaries = { en, id };
/** Language codes. English pages have no prefix in their address; the others start with their code (`/id/...`). */
export const LANGS = Object.keys(dictionaries);
const STORAGE_KEY = 'ass.locale';

let chosen = null; // for browsers that block localStorage

/** The visitor's language where the address leaves it open: the saved choice, else the browser's. */
export function preferredLocale() {
  let saved = chosen;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'en').toLowerCase();
  return LANGS.find((code) => nav.startsWith(code)) ?? 'en';
}

let locale = preferredLocale();
const listeners = new Set();

export function getLocale() { return locale; }

/** The visitor picked a language: remember it and tell the app to re-render. */
export function setLocale(next) {
  if (!LANGS.includes(next)) return;
  chosen = next;
  try { localStorage.setItem(STORAGE_KEY, next); } catch {}
  if (next === locale) return;
  useLocale(next);
  listeners.forEach(fn => fn(next));
}

/** Follow the language of the page address, without changing the visitor's saved choice. */
export function useLocale(next) {
  if (!LANGS.includes(next)) return;
  locale = next;
  document.documentElement.lang = next;
}

export function onLocaleChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function t(key, vars) {
  const dict = dictionaries[locale] || dictionaries.en;
  let str = dict[key];
  if (str === undefined) str = dictionaries.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(new RegExp(`\\{\\{\\s*${k}\\s*\\}\\}`, 'g'), () => String(v)); // a function: $& in a student's text is just text
    }
  }
  return str;
}

// Languages that write a decimal comma, and a point between the thousands.
const COMMA = new Set(['id']);

/** A number as the reader's language writes it: num(1234.5, 1) is 1,234.5 in English and 1.234,5 in Indonesian. */
export function num(value, digits) {
  const [min, max] = digits === undefined ? [0, 6] : [digits, digits];
  return value.toLocaleString(COMMA.has(locale) ? 'id-ID' : 'en-US', { minimumFractionDigits: min, maximumFractionDigits: max });
}

/**
 * The same for a text that a sim has already made from `value`, such as "0.25 kg". Texts that have a comma between digits
 * are in the right form already, and so is 25.000 when the value is twenty-five thousand.
 */
export function localNumbers(text, value) {
  const s = String(text);
  if (!COMMA.has(locale) || /\d,\d/.test(s)) return s;
  return s.replace(/\d+(?:\.\d+)+/g, (n) => {
    const parts = n.split('.');
    const thousands = parts.length > 2 || (parts[0] !== '0' && parts[1].length === 3 && Math.round(Math.abs(value)) === Number(parts.join('')));
    return thousands ? n : n.replace('.', ',');
  });
}

/** Resolve a {en, id} bilingual field from a sim manifest. */
export function tr(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[locale] ?? field.en ?? '';
}
