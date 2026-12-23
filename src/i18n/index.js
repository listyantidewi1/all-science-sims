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
      str = str.replace(new RegExp(`\\{\\{\\s*${k}\\s*\\}\\}`, 'g'), String(v));
    }
  }
  return str;
}

/** Resolve a {en, id} bilingual field from a sim manifest. */
export function tr(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[locale] ?? field.en ?? '';
}
