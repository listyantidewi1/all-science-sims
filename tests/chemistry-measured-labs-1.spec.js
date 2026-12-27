import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Density, Particle Model, Separating Mixtures, Physical or Chemical Change.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/chemistry/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/chemistry/${id}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)');
  return {
    rows,
    n: (s) => (locale === 'id' ? s.replaceAll('.', ',') : s),
    slider: (name) => page.locator('.sim-controls').getByRole('slider', { name, exact: true }),
    set(name, value) { return this.slider(name).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value); },
    record: () => page.locator('.lab-record').first().evaluate((el) => el.click()),
    cells: () => rows.last().locator('td').allTextContents(),
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('floating blocks displace their own weight in the liquids around them', async () => {
  const { density, BLOCKS, LIQUIDS } = await model('density');
  for (const block of Object.keys(BLOCKS)) for (const size of ['1', '2']) {
    const r = density({ block, size, salt: 0 }), { layer, part } = r.rest; expect(r.level - 50).toBeCloseTo(r.V, 9); expect(r.mass / r.V).toBeCloseTo(BLOCKS[block][0], 9);
    if (layer === LIQUIDS.length) { expect(r.rho).toBeGreaterThan(LIQUIDS.at(-1)[1]); continue; }
    expect(part).toBeGreaterThanOrEqual(0); expect(part).toBeLessThanOrEqual(1);
    expect(part * LIQUIDS[layer][1] + (1 - part) * (layer ? LIQUIDS[layer - 1][1] : 0)).toBeCloseTo(r.rho, 9);
  }
  // A fresh egg starts to float at about 11 % of salt by mass.
  const floats = (salt) => density({ block: 'wood', size: '1', salt }).egg.layer === 0; expect(floats(12)).toBe(false); expect(floats(13)).toBe(true);
});

test('the heating curve uses up all the heat, and the gas follows the gas law', async () => {
  const { heated, minutes, matter, SUBSTANCES, HEATER, GRAMS } = await model('particle-model');
  for (const [name, q] of Object.entries(SUBSTANCES)) {
    let last = -Infinity;
    for (let i = 0; i <= 200; i++) {
      const time = minutes(name) * i / 200, r = heated(name, time); expect(r.T).toBeGreaterThanOrEqual(last - 1e-9); last = r.T;
      const solid = Math.min(r.T, q.melt) - q.from, liquid = Math.max(0, Math.min(r.T, q.boil) - q.melt), gas = Math.max(0, r.T - q.boil);
      expect((q.c[0] * solid + q.fuse * r.melted + q.c[1] * liquid + q.vapour * r.boiled + q.c[2] * gas) * GRAMS).toBeCloseTo(HEATER * time * 60, 3);
      if (r.melted > 0 && r.melted < 1) expect(r.T).toBeCloseTo(q.melt, 9); if (r.boiled > 0 && r.boiled < 1) expect(r.T).toBeCloseTo(q.boil, 9);
    }
  }
  const p = (volume, warm, count = 30) => matter({ part: 'gas', volume, warm, count }).p;
  expect(p(1000, 20)).toBeCloseTo(100, 9); expect(p(500, 20)).toBeCloseTo(200, 9); expect(p(1000, 313)).toBeCloseTo(200, 9); expect(p(1000, 20, 15)).toBeCloseTo(50, 9);
});

test('no gram is lost when a mixture is separated', async () => {
  const { separate, lab, total, MIXTURES } = await model('separating-mixtures');
  for (const mix of Object.values(MIXTURES)) for (const method of ['filter', 'decant', 'evaporate', 'distil', 'magnet', 'paper']) {
    const { a, b, lost } = separate(mix, method);
    for (const [name, g] of Object.entries(mix)) expect((a[name] ?? 0) + (b[name] ?? 0) + (lost[name] ?? 0)).toBeCloseTo(g, 9);
  }
  expect(separate(MIXTURES['salt-water'], 'filter').a).toEqual({}); // dissolved salt goes through the paper
  const { last } = lab({ mixture: 'sand-salt', first: 'water', keep1: 'a', second: 'filter', keep2: 'b', third: 'evaporate' }, 1);
  expect(Object.keys(last.a)).toEqual(['salt']); expect(total(last.a)).toBeCloseTo(9.5, 9);
});

test('every change keeps its atoms, and only chemical changes make new molecules', async () => {
  const { CHANGES, chemical, change } = await model('physical-chemical-change'), atoms = (list) => [...list.join('')].sort().join('');
  for (const [key, c] of Object.entries(CHANGES)) {
    expect(atoms(c.after)).toBe(atoms(c.before));
    expect(change({ card: key, scale: 'closed', sort: 'none' }, 1).mass).toBe(change({ card: key, scale: 'closed', sort: 'none' }, 0).mass);
  }
  expect(Object.keys(CHANGES).filter(chemical).sort()).toEqual(['cake', 'fire', 'milk', 'paper', 'rust']);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`an unknown block is weighed, and its density is left to the pupil (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'density', '&block=x');
    await lab.record(); const cells = await lab.cells();
    expect(cells).toEqual(expect.arrayContaining([T('Unknown X', 'Bahan X'), lab.n('75.0'), '80'])); expect(cells).not.toContain(lab.n('2.50'));
    await page.goto(`${home}/chemistry/density/?autostart=1&part=egg&salt=13`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('108.2')]));
    await lab.clean();
  });

  test(`half the space gives twice the pressure (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'particle-model', '&part=gas');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['1000', '100']));
    await lab.set('Volume (cm³)', '500'); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['500', '200']));
    await lab.clean();
  });

  test(`dissolved salt passes the filter paper (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'separating-mixtures', '&mixture=salt-water&method=filter&progress=50');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    await page.goto(`${home}/chemistry/separating-mixtures/?autostart=1&mixture=salt-water&method=filter&progress=100`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.0'), lab.n('120.0')]));
    await lab.clean();
  });

  test(`rust makes the open dish heavier, and the decision is the pupil's (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'physical-chemical-change', '&card=rust&test=weigh&progress=100');
    await lab.record(); const cells = await lab.cells();
    expect(cells).toEqual(expect.arrayContaining([lab.n(T('20.0 g to 21.3 g', '20.0 g menjadi 21.3 g')), '?']));
    await lab.clean();
  });
}
