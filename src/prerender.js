/**
 * Build-time rendering, called by scripts/prerender.mjs with a DOM in place. It runs the same components as the browser,
 * so a page's HTML file holds what the app shows once it has loaded.
 */
import { useLocale, LANGS } from './i18n/index.js';
import { SITE_URL } from './site.js';
import { SUBJECTS } from './catalog/subjects.js';
import { SIMS, findSim } from './catalog/index.js';
import { setRoot, setRoute, routeFromPath, pathOf } from './lib/routes.js';
import { headHtml } from './lib/head.js';
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { loadDetails } from './components/sim-shell.js';
import { renderRoute } from './router.js';

export { SITE_URL, LANGS };

/** Every page of the site: { parts, lang, path } with path relative to the site root ('' is the home page). */
export function allPages() {
  const all = [[], ['about'], ...SUBJECTS.map((s) => [s.id]), ...SIMS.map((s) => [s.subject, s.id])];
  return all.flatMap((parts) => LANGS.map((lang) => ({ parts, lang, path: pathOf(parts, lang) })));
}

/** Returns { head, body } for a site-relative path. `root` is the prefix that leads from that page to the site root. */
export async function renderPage({ path, lang, root }) {
  useLocale(lang);
  setRoot(root);
  const route = routeFromPath(path);
  setRoute(route);
  if (route.page === 'sim') await loadDetails(findSim(...route.parts));
  const main = document.createElement('main');
  const app = document.createElement('div');
  app.append(renderHeader(), main, renderFooter());
  await renderRoute(main, route);
  return { page: route.page, head: headHtml(route), body: app.innerHTML };
}
