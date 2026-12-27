// Takes the pictures that README.md shows. Run after npm run build: node scripts/readme-screenshots.mjs [name …]
import { chromium } from 'playwright';
import { preview } from 'vite';

const wide = { width: 1280, height: 860 }, phone = { width: 390, height: 800 };
const press = (name) => (page) => page.locator('.sim-stage').getByRole('button', { name, exact: true }).click();
const set = (page, name, value) => page.locator('.sim-controls').getByRole('slider', { name, exact: true })
  .evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value);

const SHOTS = [
  { name: 'home', path: '/', size: { width: 1280, height: 1260 } },
  { name: 'subject', path: '/biology/' },
  { name: 'water-cycle', path: '/earth-space/water-cycle/', wait: 4000 },
  { name: 'light-the-bulb', path: '/physics/simple-circuit/', act: press('Close the switch') },
  { name: 'moon-phases', path: '/earth-space/moon-phases/' },
  { name: 'digestive-system-id', path: '/id/biology/digestive-system/' },
  { name: 'gel-electrophoresis', path: '/biology/gel-electrophoresis/', args: 'progress=100' },
  { name: 'network-epidemic-id', path: '/id/biology/network-epidemic/', args: 'progress=15' },
  {
    name: 'lab', path: '/biology/action-potential/', args: 'progress=100', part: '.lab-panel', size: { width: 1600, height: 1200 },
    async act(page) {
      for (const strength of [5, 10, 13, 14, 20, 40, 60]) { await set(page, 'Strength of the pulse', strength); await page.locator('.lab-record').first().evaluate((el) => el.click()); }
      await page.locator('.lab-table').evaluate((el) => { for (let e = el; e; e = e.parentElement) if (e.scrollWidth > e.clientWidth) { e.scrollLeft = 9999; break; } });
    },
  },
  { name: 'phone-home', path: '/id/', size: phone },
  { name: 'phone-fractions', path: '/id/mathematics/fractions/', size: phone },
  { name: 'phone-solar-system', path: '/earth-space/solar-system/', size: phone },
];

const wanted = process.argv.slice(2);
const server = await preview({ preview: { host: '127.0.0.1', port: 4188, strictPort: true, open: false } });
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || undefined });
try {
  for (const { name, path, args, size = wide, act, part, wait = 1500 } of SHOTS) {
    if (wanted.length && !wanted.includes(name)) continue;
    const small = size === phone;
    const page = await browser.newPage({ viewport: size, deviceScaleFactor: 2, colorScheme: 'dark', serviceWorkers: 'block', hasTouch: small, isMobile: small });
    await page.goto(`http://127.0.0.1:4188${path}?autostart=1${args ? '&' + args : ''}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(wait);
    if (act) { await act(page); await page.waitForTimeout(600); }
    if (part) await page.addStyleTag({ content: 'header { display: none !important }' }); // the fixed bar would lie over the picture
    await (part ? page.locator(part) : page).screenshot({ path: `screenshots/${name}.jpg`, type: 'jpeg', quality: 85 });
    await page.close();
    console.log(name);
  }
} finally {
  await browser.close();
  await server.close();
}
