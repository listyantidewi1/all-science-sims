import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: Fission and Fusion, Blackbody Radiation, Analog to Digital, Special Relativity.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/physics/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/physics/${id}/?autostart=1${args}`);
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

test('nuclear reactions keep protons and nucleons, and their energy is the gain in binding energy', async () => {
  const { nuclear, REACTIONS, ATOMS, MEV, perNucleon, fates } = await model('nuclear-binding-energy');
  const count = (list, i) => list.reduce((sum, n) => sum + (n === 'n' ? [0, 1] : ATOMS[n])[i], 0), bound = (list) => list.reduce((sum, n) => sum + (n === 'n' ? 0 : perNucleon(n) * ATOMS[n][1]), 0);
  for (const [reaction, [before, after]] of Object.entries(REACTIONS)) {
    expect(count(after, 0)).toBe(count(before, 0)); expect(count(after, 1)).toBe(count(before, 1));
    const r = nuclear({ panel: 'reaction', atom: 'He-4', reaction, rods: 0 }, 1);
    expect((r.m1 - r.m2) * MEV).toBeCloseTo(bound(after) - bound(before), 6);
  }
  // Published values in MeV: D-T fusion 17.59, D-D fusion 3.27, binding of He-4 28.30.
  const energy = (reaction) => { const r = nuclear({ panel: 'reaction', atom: 'He-4', reaction, rods: 0 }, 1); return (r.m1 - r.m2) * MEV; };
  expect(energy('fusion1')).toBeCloseTo(17.59, 1); expect(energy('fusion2')).toBeCloseTo(3.27, 1); expect(perNucleon('He-4') * 4).toBeCloseTo(28.3, 1);
  let last = Infinity;
  for (let rods = 0; rods <= 100; rods += 10) {
    const f = fates(rods), k = nuclear({ panel: 'chain', atom: 'He-4', reaction: 'fusion1', rods }, 1).k;
    expect(f.leak + f.fission + f.other + f.rods).toBeCloseTo(100, 9); expect(k).toBeLessThan(last); last = k;
  }
  expect(last).toBeLessThan(1);
});

test('the power meter gives the area under the curve, with and without the filter', async () => {
  const { radiation, planck } = await model('blackbody-radiation');
  const area = (T, a, z) => { const n = 20000, la = Math.log(a), d = (Math.log(z) - la) / n; let sum = 0; for (let i = 0; i < n; i++) { const x = Math.exp(la + (i + 0.5) * d); sum += planck(x, T) * x * d; } return sum; };
  for (const temp of [500, 2700, 5778, 10000]) {
    const s = { object: 'set', temp, log: '0', short: 1 };
    expect(radiation({ ...s, filter: 'none' }).power / area(temp, 0.02, 5000)).toBeCloseTo(1, 4);
    expect(radiation({ ...s, filter: 'none' }).power / (5.670374e-8 * temp ** 4)).toBeCloseTo(1, 5);
    expect(radiation({ ...s, filter: 'visible' }).power / area(temp, 0.38, 0.75)).toBeCloseTo(1, 4);
  }
});

test('the tone that is heard passes through the same samples', async () => {
  const { convert, heard } = await model('analog-to-digital');
  for (const f of [100, 700, 1000, 1900, 2600, 3000]) for (const rate of [500, 900, 1100, 1700, 4000, 16000]) {
    const slow = heard(f, rate); expect(slow).toBeLessThan(rate / 2);
    let same = 0, turned = 0;
    for (let i = 0; i < 60; i++) { const a = Math.sin(2 * Math.PI * f * i / rate), b = Math.sin(2 * Math.PI * slow * i / rate); same = Math.max(same, Math.abs(a - b)); turned = Math.max(turned, Math.abs(a + b)); }
    expect(Math.min(same, turned)).toBeLessThan(1e-9);
  }
  for (let bits = 1; bits <= 8; bits++) for (const signal of ['sine', 'voice', 'triangle']) {
    const r = convert({ signal, f: 350, rate: 15900, bits, span: '10' });
    expect(r.error).toBeLessThanOrEqual(r.step / 2 + 1e-9);
    for (const { x, code } of r.samples) { expect(Math.abs(x)).toBeLessThanOrEqual(1 + 1e-9); expect(code).toBeGreaterThanOrEqual(0); expect(code).toBeLessThan(2 ** bits); }
  }
});

test('ship and ground agree with the Lorentz transformation', async () => {
  const { relativity, C, HEIGHT, LIFE } = await model('special-relativity');
  for (const beta of [0.1, 0.6, 0.87, 0.99]) {
    const g = 1 / Math.sqrt(1 - beta ** 2), v = beta * C, tick = relativity({ scene: 'clock', beta }, 1);
    // Light leaves and returns at one place on the ship; on the ground it covers two slanting lines at speed c.
    expect(tick.t).toBeCloseTo(g * 2 * HEIGHT / C, 9); expect(2 * Math.hypot(HEIGHT, v * tick.t / 2) / tick.t).toBeCloseTo(C, 9); expect(tick.ship).toBeCloseTo(10, 9);
    // The gate moves past the resting rod in L0/v of ship time, and that is a time at one place on the ground.
    const rod = relativity({ scene: 'rod', beta, rest: 7 }, 1); expect(rod.timer).toBeCloseTo(7 / v / g, 9); expect(rod.done).toBe(true);
    // In the muon's own time the air above is shorter.
    const muon = relativity({ scene: 'muon', beta, fall: 10 }, 1); expect(muon.left).toBeCloseTo(Math.exp(-10 / g / v / LIFE), 9);
  }
  expect(relativity({ scene: 'rod', beta: 0, rest: 7 }, 1).done).toBe(false); expect(relativity({ scene: 'muon', beta: 0, fall: 10 }, 1).done).toBe(false);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`an atom and a reaction are weighed, and the energy is left to the pupil (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'nuclear-binding-energy');
    await expect(page.getByRole('button', { name: T('Play', 'Putar'), exact: true })).toBeHidden(); // nothing moves here
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['He-4', lab.n('4.03298'), lab.n('4.00260')]));
    await page.goto(`${home}/physics/nuclear-binding-energy/?autostart=1&panel=reaction&reaction=fission1&progress=50`); await lab.record(); await expect(lab.rows).toHaveCount(1);
    await page.goto(`${home}/physics/nuclear-binding-energy/?autostart=1&panel=reaction&reaction=fission1&progress=100`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('236.05259'), lab.n('235.86658')]));
    await lab.clean();
  });

  test(`the unknown star keeps its temperature to itself (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'blackbody-radiation', '&object=star&detector=0.675&filter=visible');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['?', lab.n('0.675'), T('visible', 'tampak')]));
    await lab.clean();
  });

  test(`a whistle gives a wrong tone with too few samples (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'analog-to-digital', '&signal=unknown&rate=4000');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['?', '1400']));
    await lab.set(T('Samples each second', 'Cuplikan setiap sekon'), '8000'); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['?', '2600']));
    await lab.clean();
  });

  test(`a rod counts only after it has passed the gate (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'special-relativity', '&scene=rod&progress=40');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    await page.goto(`${home}/physics/special-relativity/?autostart=1&scene=rod&progress=100`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('44.44'), 'ns'])); await lab.clean();
  });
}
