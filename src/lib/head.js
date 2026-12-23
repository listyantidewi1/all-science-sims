/**
 * <title>, description, canonical, language alternates, link-preview tags and structured data for a route. The build
 * writes them into every prerendered page; the running app swaps them when the visitor moves to another page.
 */
import { t, tr, getLocale, LANGS } from '../i18n/index.js';
import { SITE_URL } from '../site.js';
import { SIMS, simsBySubject, findSim } from '../catalog/index.js';
import { SUBJECT_BY_ID } from '../catalog/subjects.js';
import { gradeLabel } from './levels.js';
import { pathOf } from './routes.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const urlOf = (parts, lang) => `${SITE_URL}/${pathOf(parts, lang)}`;

function textOf(route) {
  const site = t('site.title');
  if (route.page === 'home') return { title: t('seo.homeTitle', { n: SIMS.length }), description: t('seo.homeDescription', { n: SIMS.length }) };
  if (route.page === 'about') return { title: `${t('about.title')} | ${site}`, description: t('seo.aboutDescription') };
  if (route.page === 'subject') {
    const s = SUBJECT_BY_ID[route.parts[0]];
    const subject = tr(s.name);
    return {
      title: `${t('seo.subjectTitle', { subject })} | ${site}`,
      description: t('seo.subjectDescription', { n: simsBySubject(s.id).length, subject, topics: tr(s.description) }),
    };
  }
  if (route.page === 'sim') {
    const sim = findSim(...route.parts);
    const subject = tr(SUBJECT_BY_ID[sim.subject].name);
    return { title: `${t('seo.simTitle', { title: tr(sim.title), subject })} | ${site}`, description: tr(sim.description) };
  }
  return { title: `${t('page.notFound')} | ${site}`, description: '' };
}

function structuredData(route, { description }) {
  const lang = getLocale();
  const url = urlOf(route.parts, lang);
  const website = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: t('site.title'), url: `${SITE_URL}/`, inLanguage: LANGS };
  if (route.page === 'home') return [{ ...website, description }];
  if (route.page === 'about') return [];

  const subject = SUBJECT_BY_ID[route.parts[0]];
  const crumbs = [[t('nav.home'), urlOf([], lang)], [tr(subject.name), urlOf([subject.id], lang)]];
  const graph = [];
  if (route.page === 'sim') {
    const sim = findSim(...route.parts);
    crumbs.push([tr(sim.title), url]);
    graph.push({
      '@type': 'LearningResource',
      '@id': url,
      url,
      name: tr(sim.title),
      description,
      inLanguage: lang,
      learningResourceType: sim.hasLab ? ['Simulation', 'Virtual lab'] : 'Simulation',
      interactivityType: 'active',
      educationalLevel: gradeLabel(sim) || undefined,
      about: tr(subject.name),
      isAccessibleForFree: true,
      license: 'https://polyformproject.org/licenses/noncommercial/1.0.0',
      isPartOf: website,
    });
  }
  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  });
  return graph;
}

/** The tags as HTML. Each one carries data-head, so the next page can replace them. */
export function headHtml(route) {
  const lang = getLocale();
  const text = textOf(route);
  const tags = [`<title data-head>${esc(text.title)}</title>`];
  if (route.page === 'notFound') {
    tags.push('<meta data-head name="robots" content="noindex" />');
    return tags.join('\n    ');
  }
  const url = urlOf(route.parts, lang);
  const meta = (attr, name, content) => tags.push(`<meta data-head ${attr}="${name}" content="${esc(content)}" />`);
  const link = (attrs) => tags.push(`<link data-head ${attrs} />`);

  meta('name', 'description', text.description);
  link(`rel="canonical" href="${url}"`);
  for (const code of LANGS) link(`rel="alternate" hreflang="${code}" href="${urlOf(route.parts, code)}"`);
  link(`rel="alternate" hreflang="x-default" href="${urlOf(route.parts, 'en')}"`);
  meta('property', 'og:type', 'website');
  meta('property', 'og:site_name', t('site.title'));
  meta('property', 'og:title', text.title);
  meta('property', 'og:description', text.description);
  meta('property', 'og:url', url);
  meta('property', 'og:locale', t('seo.ogLocale'));
  meta('property', 'og:image', `${SITE_URL}/og.png`);
  meta('property', 'og:image:width', '1200');
  meta('property', 'og:image:height', '630');
  meta('name', 'twitter:card', 'summary_large_image');

  const graph = structuredData(route, text);
  if (graph.length) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
    tags.push(`<script data-head type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
}

export function updateHead(route) {
  document.head.querySelectorAll('[data-head]').forEach((el) => el.remove());
  document.head.insertAdjacentHTML('beforeend', headHtml(route));
}
