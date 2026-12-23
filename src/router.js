import { renderHome } from './pages/home.js';
import { renderSubject } from './pages/subject.js';
import { renderSim, disposeCurrentSim } from './pages/sim.js';
import { renderAbout } from './pages/about.js';
import { renderNotFound } from './pages/not-found.js';

/** Render `route` (see lib/routes.js) into `mainEl`, replacing the page that was there. */
export async function renderRoute(mainEl, route) {
  disposeCurrentSim();
  mainEl.innerHTML = '';
  document.body.classList.toggle('is-embed', route.embed);

  if (route.page === 'home') renderHome(mainEl);
  else if (route.page === 'about') renderAbout(mainEl);
  else if (route.page === 'subject') renderSubject(mainEl, route.parts[0]);
  else if (route.page === 'sim') await renderSim(mainEl, route.parts[0], route.parts[1], { query: route.query, embed: route.embed });
  else renderNotFound(mainEl, route);
}
