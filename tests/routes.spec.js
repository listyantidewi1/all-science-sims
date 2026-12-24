import { test, expect } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';
import { SIMS } from '../src/catalog/index.js';
import { SUBJECTS } from '../src/catalog/subjects.js';
import { trackErrors } from './helpers.js';

const SITE = 'https://all-science-sims.vercel.app';
const file = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const path = (page) => new URL(page.url()).pathname + new URL(page.url()).search + new URL(page.url()).hash;

test('every page has its own HTML file, title and text in both languages', () => {
  const titles = new Set();
  for (const sim of SIMS) {
    for (const [prefix, lang] of [['', 'en'], ['id/', 'id']]) {
      const html = file(`${prefix}${sim.subject}/${sim.id}/index.html`);
      expect(html).toContain(`<html lang="${lang}"`);
      expect(html).toContain(`<link data-head rel="canonical" href="${SITE}/${prefix}${sim.subject}/${sim.id}/" />`);
      expect(html).toContain('class="learn"');
      const title = html.match(/<title data-head>([^<]+)<\/title>/)[1];
      expect(titles.has(title), `duplicate title: ${title}`).toBe(false);
      titles.add(title);
      for (const [, json] of html.matchAll(/<script data-head type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(json);
    }
  }
  expect(titles.size).toBe(SIMS.length * 2);
});

test('sitemap lists every page once and robots.txt points to it', () => {
  const locs = [...file('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs).toHaveLength(2 * (SIMS.length + SUBJECTS.length + 2));
  expect(new Set(locs).size).toBe(locs.length);
  for (const loc of locs) expect(existsSync(new URL(`../dist/${loc.slice(SITE.length + 1)}index.html`, import.meta.url)), loc).toBe(true);
  expect(file('robots.txt')).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  expect(file('404.html')).toContain('content="noindex"');
});

test('a sim page can be read without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/id/physics/pendulum/');
  await expect(page.locator('main h1')).toContainText('Bandul Sederhana');
  await expect(page.locator('.learn__prose p').first()).toContainText('Bandul sederhana');
  await page.locator('.crumbs a').nth(1).click();
  await expect(page).toHaveURL('/id/physics/');
  await expect(page.locator('.sim-card')).toHaveCount(SIMS.filter((s) => s.subject === 'physics').length);
  await context.close();
});

for (const address of ['/', '/id/', '/about/', '/id/music/', '/physics/pendulum/', '/id/computer-science/python-tracer/']) {
  test(`the app shows what the HTML of ${address} already said`, async ({ page }) => {
    const errors = trackErrors(page);
    const read = () => page.locator('#app').evaluate((el) => el.innerText.replace(/\s+/g, ' ').trim());
    await page.route('**/assets/*.js', (route) => route.abort());
    await page.goto(address);
    const before = await read();
    await page.unroute('**/assets/*.js');
    errors.length = 0; // the aborted script
    await page.goto(address);
    await page.waitForFunction(() => performance.getEntriesByType('resource').some((r) => r.name.endsWith('.js')));
    await expect.poll(read).toBe(before);
    expect(before.length).toBeGreaterThan(300);
    expect(errors).toEqual([]);
  });
}

// Hold the main script back, as a slow connection does, and let it go when the test says so.
async function slowScript(page) {
  let release;
  const held = new Promise((resolve) => { release = resolve; });
  await page.route('**/assets/index-*.js', async (route) => { await held; await route.continue(); });
  return release;
}

test('Start pressed before the scripts have arrived still starts the sim', async ({ page }) => {
  const errors = trackErrors(page);
  const release = await slowScript(page);
  await page.goto('/physics/pendulum/', { waitUntil: 'commit' });
  await page.locator('.sim-start__btn').click();
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.sim-start__btn')).toHaveAttribute('aria-busy', 'true');
  release();
  await expect(page.locator('.sim-stage canvas').first()).toBeVisible();
  await expect(page.locator('.learn')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('typing, stars and the language button also work before the scripts have arrived', async ({ page }) => {
  const release = await slowScript(page);
  await page.goto('/physics/', { waitUntil: 'commit' });
  await page.locator('.sim-card__fav').nth(2).click();
  await expect(page).toHaveURL('/physics/');
  await page.locator('.search__input').pressSequentially('pend');
  release();
  await expect(page.locator('.search__count')).not.toBeEmpty();
  await page.keyboard.type('ulum');
  await expect(page.locator('.search__input')).toHaveValue('pendulum');
  await page.locator('.search__input').fill('');
  await expect(page.locator('.sim-card__fav').nth(2)).toHaveAttribute('aria-pressed', 'true');

  const again = await slowScript(page);
  await page.goto('/physics/pendulum/', { waitUntil: 'commit' });
  await page.getByRole('button', { name: 'ID', exact: true }).click();
  again();
  await expect(page).toHaveURL('/id/physics/pendulum/');
  await expect(page.locator('.learn')).toContainText('Sains');
});

test('presses made after an early language button count too, and the share panel stays open', async ({ page }) => {
  const release = await slowScript(page);
  await page.goto('/physics/pendulum/', { waitUntil: 'commit' });
  await page.locator('.share summary').click();
  await page.getByRole('button', { name: 'ID', exact: true }).click();
  await page.locator('.sim-start__btn').click();
  release();
  await expect(page).toHaveURL('/id/physics/pendulum/');
  await expect(page.locator('.sim-stage canvas').first()).toBeVisible();
  await expect(page.locator('.share[open]')).toHaveCount(1);

  const again = await slowScript(page);
  await page.goto('/physics/', { waitUntil: 'commit' });
  for (const name of ['ID', 'EN', 'ID']) await page.getByRole('button', { name, exact: true }).click();
  await page.locator('.chip[data-level=middle]').click();
  again();
  await expect(page).toHaveURL('/id/physics/');
  await expect(page.locator('.chip.is-active')).toContainText('SMP');
});

test('an early star press never removes a favourite', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('ass.favorites', JSON.stringify(['physics/pendulum', 'physics/lenses'])));
  const release = await slowScript(page);
  await page.goto('/physics/', { waitUntil: 'commit' });
  const star = page.locator('.sim-card[href*="/pendulum/"] .sim-card__fav');
  await expect(star).toHaveAttribute('aria-pressed', 'false');
  await star.click();
  release();
  await expect(star).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ass.favorites')))).toEqual(['physics/pendulum', 'physics/lenses']);
});

test('lists that a saved level or favourites change are not shown before they are right', async ({ page }) => {
  await page.goto('/about/');
  const visible = async (address, saved) => {
    await page.evaluate((s) => { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(`ass.${k}`, JSON.stringify(v)); }, saved);
    const release = await slowScript(page);
    await page.goto(address, { waitUntil: 'commit' });
    const early = await page.locator('main h1').isVisible();
    release();
    await expect(page.locator('main h1')).toBeVisible();
    return early;
  };
  expect(await visible('/physics/', { level: 'primary' })).toBe(false);
  expect(await visible('/', { favorites: ['physics/pendulum'] })).toBe(false);
  expect(await visible('/', { favorites: [], level: 'all' })).toBe(true);
  expect(await visible('/physics/', { favorites: ['physics/pendulum'] })).toBe(true);
});

test('the text of a page stays when no other file can be loaded', async ({ page }) => {
  await page.route('**/assets/details-*.js', (route) => route.abort());
  await page.goto('/physics/pendulum/');
  await page.waitForFunction(() => window.earlyPresses === null); // the app is running
  await expect(page.locator('.learn__questions li')).toHaveCount(3);
  await expect(page.locator('.sim-details li').first()).toBeVisible();
});

test('browsers from 2021 can open pages, old links and embeds', async ({ page }) => {
  const errors = trackErrors(page);
  await page.addInitScript(() => {
    for (const [owner, names] of [[Array.prototype, ['at', 'findLast', 'findLastIndex', 'toSorted', 'toReversed', 'with']], [String.prototype, ['at']], [Object, ['hasOwn', 'groupBy']], [window, ['structuredClone']]]) {
      for (const name of names) delete owner[name];
    }
  });
  for (const address of ['/physics/pendulum/', '/#/physics/pendulum', '/#/embed/physics/pendulum', '/id/computer-science/python-tracer/']) {
    await page.goto('about:blank');
    await page.goto(address);
    await page.locator('.sim-start__btn').click();
    await expect(page.locator('.sim-start')).toHaveCount(0);
    await expect(page.locator('.sim-controls button, .sim-controls input').first()).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('old #/ addresses open the page at its new address', async ({ page }) => {
  await page.goto('/#/mathematics/pi-polygons?polygon-sides-n=24&lang=id&autostart=1');
  await expect(page.getByRole('slider').first()).toHaveValue('24');
  expect(path(page)).toBe('/id/mathematics/pi-polygons/?polygon-sides-n=24&autostart=1');
  await page.goto('/#/biology');
  await expect(page.locator('.sim-card').first()).toBeVisible();
  expect(path(page)).toBe('/biology/');
});

test('links move between pages without reloading, and back returns', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/');
  await page.evaluate(() => { window.sameDocument = true; });
  await page.locator('.subject-card[data-subject="physics"]').click();
  await expect(page).toHaveURL('/physics/');
  await expect(page).toHaveTitle(/^Physics simulations/);
  await page.locator('.sim-card', { hasText: 'Simple Pendulum' }).click();
  await expect(page).toHaveURL('/physics/pendulum/');
  await expect(page).toHaveTitle(/^Simple Pendulum/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/physics/pendulum/`);
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.sim-stage canvas').first()).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('/physics/');
  await expect(page.locator('.sim-card').first()).toBeVisible();
  await page.goBack();
  await expect(page.locator('.subject-card')).toHaveCount(SUBJECTS.length);
  await page.goForward();
  await expect(page.locator('.crumbs')).toContainText('Physics');
  expect(await page.evaluate(() => window.sameDocument)).toBe(true);
  expect(errors).toEqual([]);
});

test('the language buttons switch between the two addresses of a page', async ({ page }) => {
  await page.goto('/physics/pendulum/?length-l-m=2');
  await page.getByRole('button', { name: 'ID', exact: true }).click();
  await expect(page).toHaveURL('/id/physics/pendulum/?length-l-m=2');
  await expect(page.locator('main h1')).toContainText('Bandul Sederhana');
  await expect(page).toHaveTitle(/^Bandul Sederhana/);
  await page.getByRole('button', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL('/physics/pendulum/?length-l-m=2');
});

test('an address decides the language of its page but not the saved choice', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'ID', exact: true }).click();
  await expect(page).toHaveURL('/id/');
  await page.goto('/physics/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goto('/');
  await expect(page).toHaveURL('/id/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
});

test('Back keeps a language picked since, and pressing the current language saves it', async ({ page }) => {
  await page.goto('/physics/');
  await page.locator('.sim-card').first().click();
  await page.getByRole('button', { name: 'ID', exact: true }).click();
  await page.goBack();
  await expect(page).toHaveURL('/id/physics/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  await page.goto('/physics/');
  await page.getByRole('button', { name: 'EN', exact: true }).click();
  await page.locator('.brand').click();
  await expect(page).toHaveURL('/');
  await page.reload();
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Back knows about a language picked before a reload or on a page loaded in full, and about later visits', async ({ page }) => {
  await page.goto('/physics/');
  await page.goto('/physics/pendulum/');
  await page.getByRole('button', { name: 'ID', exact: true }).click();
  await page.reload();
  await page.goBack();
  await expect(page).toHaveURL('/id/physics/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  // An English address opened after that stays English when the visitor comes back to it.
  await page.goto('/chemistry/');
  await page.locator('.sim-card').first().click();
  await expect(page.locator('.sim-start')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('/chemistry/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('a picked language lasts when the browser blocks storage', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'id-ID' });
  const page = await context.newPage();
  const errors = trackErrors(page);
  await page.addInitScript(() => {
    for (const name of ['localStorage', 'sessionStorage']) Object.defineProperty(window, name, { get() { throw new DOMException('blocked', 'SecurityError'); } });
  });
  await page.goto('/id/physics/');
  await page.getByRole('button', { name: 'EN', exact: true }).click();
  await page.locator('.brand').click();
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(errors).toEqual([]);
  await context.close();
});

test('an Indonesian browser gets the Indonesian home page', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'id-ID' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page).toHaveURL('/id/');
  await expect(page.locator('.hero p')).toContainText('simulasi');
  await context.close();
});

test('the site also works in a subfolder, and unknown pages say so', async ({ page }) => {
  const errors = trackErrors(page);
  // Serve dist/ under /lab/ by rewriting requests to the preview server.
  await page.route('**/lab/**', async (route) => {
    const url = route.request().url().replace('/lab/', '/');
    await route.fulfill({ response: await route.fetch({ url }) });
  });
  await page.goto('/lab/id/physics/pendulum/');
  await page.locator('.crumbs a').nth(1).click();
  await expect(page).toHaveURL('/lab/id/physics/');
  await page.locator('.sim-card').first().click();
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.sim-stage canvas, .sim-stage svg').first()).toBeVisible();
  await page.goto('/lab/#/physics/no-such-sim');
  await expect(page.locator('main')).toContainText(/not found/i);
  await expect(page.locator('main a')).toHaveAttribute('href', '/lab/');
  expect(errors).toEqual([]);
});

test('local builds do not count visits', async ({ page }) => {
  const requests = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.goto('/physics/pendulum/');
  await expect(page.locator('.learn')).toBeVisible();
  expect(await page.evaluate(() => 'va' in window)).toBe(false);
  // A diagram on this page has an element with the id "va", which browsers also offer as window.va.
  const errors = trackErrors(page);
  await page.goto('/computer-science/von-neumann-cpu/');
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.lab-panel')).toBeVisible();
  expect(errors).toEqual([]);
  expect(requests.filter((u) => /_vercel|insights|vercel-scripts/.test(u))).toEqual([]);
});

test.describe('offline', () => {
  test.use({ serviceWorkers: 'allow' });
  test('visited pages reopen, and other pages open from the saved home page', async ({ page, context }) => {
    await page.goto('/physics/pendulum/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
    await page.reload(); // now through the service worker, which saves the page and its files
    await expect(page.locator('.learn')).toBeVisible();
    await context.setOffline(true);
    await page.goto('/physics/pendulum/?length-l-m=2');
    await expect(page.locator('main h1')).toContainText('Simple Pendulum');
    await page.goto('/id/chemistry/');
    await expect(page.locator('main h1')).toContainText('Kimia');
    expect(path(page)).toBe('/id/chemistry/');
  });

  test('an English address stays English in an Indonesian browser', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'id-ID', serviceWorkers: 'allow' });
    const page = await context.newPage();
    await page.goto('/physics/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
    await context.setOffline(true);
    await page.goto('/chemistry/'); // never opened, and only the first page and the home page are saved
    await expect(page.locator('main h1')).toContainText('Chemistry');
    expect(path(page)).toBe('/chemistry/');
    await context.close();
  });
});
