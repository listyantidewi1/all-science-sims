// Run after npm run build. Emits one JSON line per localized simulation.
// These are leads for human review. They are not WCAG conformance checks.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { SIMS } from '../src/catalog/index.js';

const server = await preview({ preview: { host: '127.0.0.1', port: 4187, strictPort: true } });
const jobs = SIMS.filter(s => process.argv.length === 2 || process.argv.slice(2).includes(s.id))
  .flatMap(s => ['en', 'id'].map(lang => ({ path: s.subject + '/' + s.id, lang })));
let browser;
async function worker() {
  const page = await browser.newPage({
    viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true,
    serviceWorkers: 'block', reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(12000);
  while (jobs.length) {
    const row = jobs.shift();
    try {
      const prefix = row.lang === 'id' ? '/id/' : '/';
      await page.goto('http://127.0.0.1:4187' + prefix + row.path + '/?autostart=1', { waitUntil: 'domcontentloaded' });
      await page.locator('.sim-stage :is(canvas, svg, .sim-controls, .lab-panel)').first().waitFor({ state: 'attached' });
      await page.evaluate(() => document.fonts.ready.then(() => new Promise(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))));
      Object.assign(row, await page.evaluate(() => {
        const stage = document.querySelector('.sim-stage');
        const visible = selector => [...stage.querySelectorAll(selector)].filter(e => {
          const rect = e.getBoundingClientRect();
          return rect.width > 1 && rect.height > 1 && getComputedStyle(e).visibility !== 'hidden';
        });
        const controls = visible('input, button, select, textarea').filter(e => !e.closest('.lab-panel, .handle-a11y'));
        const labels = controls.map(e => e.getAttribute('aria-label') || e.getAttribute('aria-labelledby')
          || e.labels?.[0]?.textContent || e.getAttribute('title') || (e.tagName === 'BUTTON' && e.innerText) || '');
        const centres = controls.map(e => {
          const r = e.getBoundingClientRect();
          return [r.x + r.width / 2, r.y + r.height / 2];
        });
        const close = centres.some(([x, y], i) => centres.slice(i + 1).some(([a, b]) => Math.hypot(x-a, y-b) < 39.9));
        const unnamedCanvas = visible('canvas').some(e => !e.getAttribute('aria-label') &&
          !e.getAttribute('aria-labelledby') && !e.closest('[aria-hidden=true]'));
        return { overflow: document.documentElement.scrollWidth - innerWidth, labels, close, unnamedCanvas,
          lab: !!stage.querySelector('.lab-panel'), errorBanner: !!stage.querySelector('.sim-error') };
      }));
      if (process.env.AUDIT_MODES === '1') {
        const bar = page.locator('.learning-switch button');
        const widths = [];
        for (const index of [1, 2, 0]) {
          await bar.nth(index).evaluate(el => el.click());
          if (index) {
            const selector = index === 2 ? '.learning-challenge textarea'
              : row.lab ? '.learning-guide button' : '.learning-notebook textarea';
            await page.locator(selector).first().waitFor({ state: 'visible' });
          }
          widths.push(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
        }
        row.modeOverflow = Math.max(...widths);
        if (row.modeOverflow > 1) process.exitCode = 1;
      }
    } catch (error) {
      row.error = error.message.slice(0, 180);
      process.exitCode = 1;
    }
    console.log(JSON.stringify(row));
  }
  await page.close();
}
try {
  browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || undefined });
  await Promise.all(Array.from({ length: 4 }, worker));
} finally {
  await browser?.close();
  await server.close();
}
