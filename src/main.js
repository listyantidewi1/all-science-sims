import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderRoute } from './router.js';
import { onLocaleChange, getLocale, preferredLocale, useLocale } from './i18n/index.js';
import { registerServiceWorker, initInstallPrompt } from './lib/pwa.js';
import { initRoot, parseUrl, getRoute, setRoute, href, pathOf } from './lib/routes.js';
import { updateHead } from './lib/head.js';
import { initAnalytics, countPage } from './lib/analytics.js';
import { findSim } from './catalog/index.js';
import { keepDelivered } from './components/sim-shell.js';
import { initZoom } from './components/zoom.js';
import { initQuiz } from './components/learn.js';

const app = document.getElementById('app');
let main = null;
let shown = null; // address on screen

// How often the language buttons were used in this tab, and for which language. Every history entry remembers the count
// it was last shown with, so Back can tell whether a language was picked since.
let picks = { count: 0, lang: null };
function readPicks() {
  try { picks = JSON.parse(sessionStorage.getItem('ass.picks')) ?? picks; } catch {}
  return picks;
}
const pickedSince = () => readPicks().count > (history.state?.picks ?? 0);

/** Header, an empty <main> and footer, in the current language. */
function renderChrome() {
  main = document.createElement('main');
  app.replaceChildren(renderHeader(), main, renderFooter());
}

/** The address a route should have. Embeds and unknown pages keep the one they were opened with. */
function addressOf(route) {
  return route.embed || route.page === 'notFound' ? null : href(route.parts, route.query);
}

function show(route, { chrome = false } = {}) {
  history.replaceState({ picks: readPicks().count }, '', addressOf(route) ?? location.href);
  shown = location.href;
  setRoute(route);
  updateHead(route);
  if (chrome) renderChrome();
  renderRoute(main, route);
}

/** Show the page at the current address. After Back or Forward, in the language picked since that page was left. */
function go({ back = false } = {}) {
  const route = parseUrl(location);
  const lang = (back && !route.legacy && pickedSince() && picks.lang) || route.lang || preferredLocale();
  const chrome = !main || lang !== getLocale();
  useLocale(lang);
  show(route, { chrome });
  if (route.page === 'notFound') return;
  const kind = { home: '', about: 'about/', subject: '[subject]/', sim: '[subject]/[sim]/' }[route.page];
  if (route.embed) countPage(`embed/${pathOf(route.parts)}`, '/embed/[subject]/[sim]/');
  else countPage(pathOf(route.parts), `/${getLocale() === 'en' ? '' : '[lang]/'}${kind}`);
}

function navigate(address) {
  if (address !== location.href) history.pushState(null, '', address);
  go();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// The language buttons: same page, same control values, other language.
onLocaleChange((lang) => {
  picks = { count: readPicks().count + 1, lang };
  try { sessionStorage.setItem('ass.picks', JSON.stringify(picks)); } catch {}
  show(getRoute(), { chrome: true });
});

// Follow links between pages without reloading. Anything that is not one of our pages is left to the browser.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
  if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin || (url.hash && !url.hash.startsWith('#/'))) return;
  if (parseUrl(url).page === 'notFound') return;
  e.preventDefault();
  navigate(url.href);
});

// Back and forward, and old `#/...` addresses typed or clicked on an open page. Browsers fire both events for a hash
// change; the second one finds the address already on screen.
const onMove = () => {
  if (location.href === shown) return;
  if (location.hash && !location.hash.startsWith('#/')) return;
  go({ back: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
};
window.addEventListener('popstate', onMove);
window.addEventListener('hashchange', onMove);
// A page the browser kept in memory and shows again as it was left.
window.addEventListener('pageshow', (e) => { if (e.persisted && pickedSince()) go({ back: true }); });

/** The same button, link or field after the app has replaced the page's HTML with its own copy, in any language. */
function twinOf(el) {
  const mark = (x) => {
    const link = x.closest('a');
    const block = x.closest('[class]:not(.is-active)'); // the element itself or the part of the page it is in
    return JSON.stringify([link && parseUrl(new URL(link.href)).parts, block?.classList[0], { ...x.dataset }]);
  };
  const wanted = mark(el);
  return [...app.querySelectorAll(el.localName)].find((x) => mark(x) === wanted);
}

// The page can be read, typed in and pressed before this script has arrived. Carry over what the visitor did.
function start() {
  initRoot();
  initInstallPrompt();
  initAnalytics();
  initZoom();
  initQuiz();

  const route = parseUrl(location);
  if (route.page === 'sim' && !route.legacy) keepDelivered(findSim(...route.parts), document.documentElement.lang, app);
  const pressed = window.earlyPresses ?? []; // collected by the inline script in index.html
  window.earlyPresses = null;
  for (const button of pressed) button.removeAttribute('aria-busy'); // the Learn section keeps its buttons
  const focused = app.contains(document.activeElement) ? document.activeElement : null;
  const typed = app.querySelector('.search__input')?.value;
  const sharing = app.querySelector('.share')?.open;
  const [visit] = performance.getEntriesByType('navigation');

  try { go({ back: visit?.type === 'back_forward' }); } finally { document.documentElement.classList.remove('booting'); }

  // The language first: it renders the page again, which would undo the other presses.
  const language = pressed.filter((b) => b.dataset.lang).pop();
  if (language) twinOf(language)?.click();
  if (sharing) app.querySelector('.share').open = true;
  for (const button of pressed) {
    const twin = button.dataset.lang ? null : button.isConnected ? button : twinOf(button);
    // The HTML shows every star empty. Where the sim already is a favourite, the press has nothing left to do.
    if (twin && !(twin.matches('.sim-card__fav') && twin.getAttribute('aria-pressed') === 'true')) twin.click();
  }
  const search = app.querySelector('.search__input');
  if (typed && search) {
    search.value = typed;
    search.dispatchEvent(new Event('input'));
  }
  if (focused) (focused.isConnected ? focused : twinOf(focused))?.focus({ preventScroll: true });
  registerServiceWorker();
}
start();
