/**
 * Routes and links. Every page has a real address, and scripts/prerender.mjs writes an HTML file for each one:
 *
 *   /                          home (language from the saved choice, else the browser)
 *   /about/                    about
 *   /<subject>/                subject page
 *   /<subject>/<sim>/[?k=v]    sim page; k=v presets its controls (deep link)
 *   /id/...                    the same pages in Bahasa Indonesia
 *   /#/embed/<subject>/<sim>[?k=v]   stage-only view for <iframe> embedding
 *
 * Addresses from before 1.22.0 (`/#/physics/pendulum?k=v&lang=id`) still work: they are parsed here and main.js replaces
 * them with the new address.
 *
 * Reserved query keys: autostart=1 skips the Start gate; lang=en|id picks the language (embeds and old links).
 */
import { getLocale, LANGS } from '../i18n/index.js';
import { findSim } from '../catalog/index.js';
import { SUBJECT_BY_ID } from '../catalog/subjects.js';

/** Path prefix of the site root: '/' on a domain, '/repo/' on a project page, '../../' while prerendering. */
let root = '/';

/** The prerendered file knows how deep it sits (data-root); resolve that against the address it was opened at. */
export function initRoot() {
  const rel = document.documentElement.dataset.root;
  // The dev server answers every address with the same index.html, so its data-root says nothing about depth.
  root = import.meta.env?.DEV || !rel ? '/' : new URL(rel, location.href.split(/[?#]/)[0]).pathname;
}

export function setRoot(value) { root = value; }
export function siteRoot() { return root; }

let current = { page: 'home', parts: [], lang: null, embed: false, legacy: false, query: new URLSearchParams() };

export function getRoute() { return current; }

const listeners = new Set();

/** Run `fn` when another page is about to be shown. Returns a function that unsubscribes. */
export function onRouteChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setRoute(route) {
  current = route;
  [...listeners].forEach((fn) => fn(route));
}

function pageOf(parts) {
  if (parts.length === 0) return 'home';
  if (parts.length === 1) return parts[0] === 'about' ? 'about' : SUBJECT_BY_ID[parts[0]] ? 'subject' : 'notFound';
  return parts.length === 2 && findSim(parts[0], parts[1]) ? 'sim' : 'notFound';
}

/** Parse a site-relative path such as `id/physics/pendulum/`. */
export function routeFromPath(path, query = new URLSearchParams(), legacy = false) {
  const parts = path.split('/').filter(Boolean);
  if (parts[parts.length - 1] === 'index.html') parts.pop();
  const embed = parts[0] === 'embed';
  if (embed) parts.shift();
  let lang = null;
  if (parts[0] !== 'en' && LANGS.includes(parts[0])) lang = parts.shift();
  // A page address without a language prefix is the English page. The home page, old hash links and embeds leave the
  // language open: saved choice, then the browser's.
  else if (parts.length && !legacy) lang = 'en';
  if (LANGS.includes(query.get('lang'))) lang = query.get('lang');
  let page = pageOf(parts);
  if (embed && page !== 'sim') page = 'notFound';
  return { page, parts, lang, embed, legacy, query };
}

export function parseUrl(url) {
  if (url.hash.startsWith('#/')) {
    const raw = url.hash.slice(2);
    const q = raw.indexOf('?');
    return routeFromPath(q < 0 ? raw : raw.slice(0, q), new URLSearchParams(q < 0 ? '' : raw.slice(q + 1)), true);
  }
  const query = new URLSearchParams(url.search);
  if (!url.pathname.startsWith(root)) return { page: 'notFound', parts: [], lang: null, embed: false, legacy: false, query };
  return routeFromPath(url.pathname.slice(root.length), query);
}

/** Site-relative path of a page: `physics/pendulum/`, `id/physics/pendulum/`, or '' for the English home page. */
export function pathOf(parts, lang = getLocale()) {
  return [...(lang === 'en' ? [] : [lang]), ...parts].map((p) => `${p}/`).join('');
}

/** Link to a page in the current language: href(), href(['physics']), href(['physics', 'pendulum'], query). */
export function href(parts = [], query = null, lang = getLocale()) {
  const q = new URLSearchParams(query ?? '');
  q.delete('lang');
  const qs = q.toString();
  return `${root}${pathOf(parts, lang)}${qs ? `?${qs}` : ''}`;
}

/** Link to the stage-only view of a sim. */
export function embedHref(parts, query = null, lang = getLocale()) {
  const q = new URLSearchParams(query ?? '');
  q.delete('lang');
  if (lang !== 'en') q.set('lang', lang);
  const qs = q.toString();
  return `${root}#/embed/${parts.join('/')}${qs ? `?${qs}` : ''}`;
}
