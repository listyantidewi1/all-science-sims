// Takes the pictures that README.md shows. Run after npm run build: node scripts/readme-screenshots.mjs [name …]
import { chromium } from 'playwright';
import { preview } from 'vite';

const wide = { width: 1360, height: 920 }, phone = { width: 390, height: 948 };
const press = (name) => (page) => page.locator('.sim-stage').getByRole('button', { name, exact: true }).click();
const set = (page, name, value) => page.locator('.sim-controls').getByRole('slider', { name, exact: true })
  .evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value);

const SHOTS = [
  { name: 'home', path: '/', size: { width: 1360, height: 1290 } },
  { name: 'subject', path: '/id/physics/', size: { width: 1360, height: 720 } },
  { name: 'flower', path: '/biology/flower-pollination/', args: 'progress=14' },
  { name: 'tsunami', path: '/earth-space/tsunami-waves/', args: 'probe=285' },
  { name: 'projectile', path: '/physics/projectile-motion/', async act(page) {
    await press('Launch')(page);
    await page.waitForFunction(() => /flight time [1-9]/.test(document.querySelector('.sim-stage canvas')?.getAttribute('aria-label')));
  } },
  { name: 'titration', path: '/chemistry/titration/', args: 'added=25' },
  { name: 'pondweed-id', path: '/id/biology/photosynthesis/' },
  { name: 'circulation-id', path: '/id/biology/double-circulation/', args: 'progress=73' },
  {
    name: 'lab', path: '/biology/plant-tropisms/', args: 'part=block', part: '.lab-panel', size: { width: 1600, height: 1200 },
    async act(page) {
      for (const dose of [0, 25, 50, 75, 100, 125, 150, 200]) {
        await set(page, 'Auxin in the jelly (µg/L)', dose);
        await page.locator('.lab-record').first().evaluate(el => el.click());
      }
      if (await page.locator('.lab-panel tr:has(.lab-num)').count() !== 8) throw new Error('Incomplete measurement table');
    },
  },
  { name: 'phone-food-id', path: '/id/biology/food-tests/', size: phone },
  { name: 'phone-plotter', path: '/mathematics/function-plotter/', size: phone, args: 'f=3sin(x)' },
  { name: 'phone-ecg-id', path: '/id/biology/ecg/', size: phone },
];

const wanted = process.argv.slice(2);
const server = await preview({ preview: { host: '127.0.0.1', port: 4188, strictPort: true, open: false } });
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || undefined });
try {
  for (const { name, path, args, size = wide, act, part, wait = 1500 } of SHOTS) {
    if (wanted.length && !wanted.includes(name)) continue;
    const small = size === phone;
    const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1.5, reducedMotion: 'reduce', colorScheme: 'dark', serviceWorkers: 'block', hasTouch: small, isMobile: small });
    await page.goto(`http://127.0.0.1:4188${path}?autostart=1${args ? '&' + args : ''}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(wait);
    if (act) { await act(page); await page.waitForTimeout(600); }
    if (name !== 'home' && name !== 'subject') await page.locator('.sim-stage canvas').first().waitFor();
    if (part) await page.addStyleTag({ content: 'header { display: none !important }' }); // the fixed bar would lie over the picture
    await (part ? page.locator(part) : page).screenshot({ path: `screenshots/${name}.jpg`, type: 'jpeg', quality: 85 });
    await page.close();
    console.log(name);
  }
} finally {
  await browser.close();
  await server.close();
}
