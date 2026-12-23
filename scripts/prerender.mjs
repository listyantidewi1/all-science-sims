/**
 * Vite plugin: after the bundle is written, turn dist/index.html into one HTML file per page and language, and add
 * sitemap.xml, robots.txt and 404.html. Search engines and link previews then get each sim's own title, description and
 * text, and readers see the page before the JavaScript has loaded.
 *
 * Pages are rendered by the app's own components (src/prerender.js) on a small DOM (linkedom), so there is no second set
 * of templates to keep in step.
 */
import { createServer } from 'vite';
import { parseHTML } from 'linkedom';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const GLOBALS = ['window', 'document', 'location'];

function useDom(url) {
  const { window, document } = parseHTML('<!doctype html><html><head></head><body></body></html>');
  Object.assign(globalThis, { window, document, location: new URL(url) });
}

function fill(template, { head, body, lang, root, others = '', saved = '' }) {
  const replace = (html, from, to) => {
    if (!html.includes(from)) throw new Error(`prerender: "${from}" not found in dist/index.html`);
    return html.replace(from, () => to);
  };
  let html = template.replace(/<!--head-->[\s\S]*?<!--\/head-->/, () => head);
  html = replace(html, '<html lang="en" data-root="./">', `<html lang="${lang}" data-root="${root}"${others && ` data-any-lang="${others}"`}${saved && ` data-saved="${saved}"`}>`);
  // Files next to index.html (scripts, styles, icons) are now `root` away.
  html = html.replace(/(\s(?:href|src)=")\.\//g, (_, attr) => attr + root);
  return replace(html, '<div id="app"></div>', `<div id="app">${body}</div>`);
}

function sitemap(site, pages) {
  const urls = pages.map(({ parts, path }) => {
    const alternates = pages.filter((p) => p.parts === parts).map((p) => `<xhtml:link rel="alternate" hreflang="${p.lang}" href="${site}/${p.path}"/>`);
    return `  <url><loc>${site}/${path}</loc>${alternates.join('')}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

export function prerender() {
  let config, outDir, written = false;
  return {
    name: 'prerender',
    apply: 'build',
    configResolved(c) { config = c; outDir = resolve(c.root, c.build.outDir); },
    writeBundle() { written = true; },
    async closeBundle() {
      if (!written) return; // the build failed: let its own error be the one reported
      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      const write = (file, text) => {
        mkdirSync(dirname(join(outDir, file)), { recursive: true });
        writeFileSync(join(outDir, file), text);
      };
      const saved = Object.fromEntries(GLOBALS.map((k) => [k, globalThis[k]]));
      const vite = await createServer({
        root: config.root, mode: config.mode, envDir: config.envDir, configFile: false, appType: 'custom', logLevel: 'error',
        server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        useDom('https://localhost/');
        globalThis.navigator ??= { language: 'en' }; // Node 20 has none
        const app = await vite.ssrLoadModule('/src/prerender.js');
        const pages = app.allPages();
        for (const { parts, lang, path } of pages) {
          useDom(`${app.SITE_URL}/${path}`);
          const up = '../'.repeat(path.split('/').length - 1) || './';
          const { page, head, body } = await app.renderPage({ path, lang, root: up });
          if (page === 'notFound') throw new Error(`prerender: no page at /${path}`);
          if (parts.length === 2 && !body.includes('class="learn"')) throw new Error(`prerender: /${path} has no Learn text`);
          write(`${path}index.html`, fill(template, {
            head, body, lang, root: up,
            others: path ? '' : app.LANGS.filter((l) => l !== 'en').join('|'),
            saved: { home: 'level favorites', subject: 'level' }[page], // what the visitor's browser may hold that changes the page
          }));
        }
        // Served for unknown addresses at any depth, so its links start at the root of the site's address.
        const base = new URL(`${app.SITE_URL}/`).pathname;
        useDom(`${app.SITE_URL}/404`);
        const missing = await app.renderPage({ path: '404', lang: 'en', root: base });
        write('404.html', fill(template, { ...missing, lang: 'en', root: base }));
        write('sitemap.xml', sitemap(app.SITE_URL, pages));
        write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${app.SITE_URL}/sitemap.xml\n`);
        this.info?.(`${pages.length} pages`);
      } finally {
        await vite.close();
        for (const k of GLOBALS) { if (saved[k] === undefined) delete globalThis[k]; else globalThis[k] = saved[k]; }
      }
    },
  };
}
