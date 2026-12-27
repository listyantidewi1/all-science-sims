import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: Mirrors, Bernoulli, Diffraction, Photoelectric, Double Slit.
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

test('mirror images obey the mirror equation, and every image within reach can be caught', async () => {
  const { mirror, REACH } = await model('mirrors');
  for (const type of ['concave', 'convex']) for (let f = 30; f <= 250; f += 20) for (let object = 20; object <= 500; object += 30) {
    const r = mirror({ type, f, object, height: 40, screen: 100 });
    if (type === 'concave' && object === f) { expect(r.image).toBe(null); expect(r.spot).toBe(40); expect(r.sharp).toBe(false); continue; }
    expect(1 / object + 1 / r.image).toBeCloseTo((type === 'concave' ? 1 : -1) / f, 10);
    expect(r.real).toBe(type === 'concave' && object > f);
    if (r.real && r.image <= REACH) expect(mirror({ type, f, object, height: 40, screen: Math.round(r.image) }).sharp).toBe(true);
    if (!r.real) for (const screen of [10, 100, 600]) expect(mirror({ type, f, object, height: 40, screen }).sharp).toBe(false);
  }
});

test('water keeps its flow and its energy, and carries equal volumes between the dots', async () => {
  const { venturi, slices, area, LENGTH } = await model('bernoulli');
  for (const [narrow, v1, p1, v2, p2] of [[0.5, 1, 100, 2, 98500], [0.25, 1, 100, 4, 92500], [0.2, 1, 100, 5, 88000], [0.5, 4, 100, 8, 76000], [1, 5, 50, 5, 50000]]) {
    const r = venturi({ narrow, v1, p1 });
    expect(r.v2).toBeCloseTo(v2, 9); expect(r.p2).toBeCloseTo(p2, 6); expect(r.boils).toBe(false);
  }
  expect(venturi({ narrow: 0.2, v1: 2.85, p1: 100 }).boils).toBe(false);
  expect(venturi({ narrow: 0.2, v1: 2.9, p1: 100 }).boils).toBe(true);
  // A dot moves as fast as continuity says, wide or narrow.
  for (const narrow of [0.05, 0.4, 1]) {
    const s = { narrow, v1: 1 }, a = slices(s, 1, 22), b = slices(s, 1.001, 22);
    a.forEach((u, i) => { if (b[i] > u && (u < 0.18 || (u > 0.42 && u < 0.57))) expect(((b[i] - u) * LENGTH) / 0.001).toBeCloseTo(1 / area(u, narrow), 1); });
  }
});

test('slit patterns equal the sum of many small waves', async () => {
  const { brightness } = await model('diffraction');
  const waves = ({ n, a, d, lam }, sin) => {
    let re = 0, im = 0; const parts = 400;
    for (let k = 0; k < n; k++) for (let i = 0; i < parts; i++) { const x = k * d + ((i + 0.5) / parts) * a, phase = (2 * Math.PI * x * 1000 * sin) / lam; re += Math.cos(phase); im += Math.sin(phase); }
    return (re * re + im * im) / (n * parts) ** 2;
  };
  for (const s of [{ n: 1, a: 30, d: 200, lam: 600 }, { n: 2, a: 50, d: 200, lam: 600 }, { n: 5, a: 30, d: 200, lam: 450 }, { n: 8, a: 190, d: 200, lam: 780 }])
    for (const sin of [0, 0.0005, 0.003, 0.0031, 0.006, 0.012, 0.0201]) expect(brightness(s, sin)).toBeCloseTo(waves(s, sin), 4);
  // Bright fringes next to the exact order stay bright: no spikes and no holes from 0 ÷ 0.
  for (const off of [0, 1e-15, 1e-12, 1e-9]) expect(brightness({ n: 5, a: 30, d: 200, lam: 600 }, 0.003 + off)).toBeCloseTo(0.927, 2);
});

test('the stopping voltage equals the energy left over', async () => {
  const { cell, WORK } = await model('photoelectric');
  for (const metal of Object.keys(WORK)) for (const f of [1, 5, 8, 12.3, 12.4, 20]) {
    const left = 0.4136 * f - WORK[metal];
    for (const intensity of [0.1, 3]) {
      expect(cell({ metal, f, intensity, V: 0 }).current).toBeCloseTo(left > 0 ? 10 * intensity : 0, 9);
      expect(cell({ metal, f, intensity, V: Math.max(0, left) + 0.001 }).current).toBe(0);
      if (left > 0.1) expect(cell({ metal, f, intensity, V: left - 0.05 }).current).toBeGreaterThan(0);
    }
  }
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`mirrors ask for a sharp image first (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'mirrors', '&focal-length-f-px=100&object-distance-d-o-px=300'); // an old link
    await lab.record();
    await expect(page.locator('.lab-panel')).toContainText(T('Move the screen until it is sharp', 'Geser layar sampai tajam'));
    await expect(lab.rows).toHaveCount(0);
    await lab.set(T('Screen distance (cm)', 'Jarak layar (cm)'), 150);
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['100', '300', '150', '20']));
    await lab.set(T('Object distance (cm)', 'Jarak benda (cm)'), 100);
    await lab.record();
    await expect(lab.rows).toHaveCount(1);
    await lab.clean();
  });

  test(`Bernoulli gives no reading when the water would boil (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'bernoulli', '&narrow-section-a2-m2=0.5&inlet-speed-v1-m-s=3');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('6.00'), lab.n('86.5'), lab.n('13.5')]));
    await lab.set(T('Area at B (m²)', 'Luas di B (m²)'), 0.05);
    await lab.record();
    await expect(lab.rows).toHaveCount(1);
    await expect(page.locator('.lab-panel')).toContainText(T('The water would boil at B', 'Air akan mendidih di B'));
    await lab.clean();
  });

  test(`diffraction keeps the slits apart and finds the dark place (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'diffraction', '&slit-width-m=20');
    await lab.set(T('Light meter (mm from the middle)', 'Pengukur cahaya (mm dari tengah)'), 30);
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['20', lab.n('30.0'), lab.n('0.0')]));
    await lab.set(T('Number of slits', 'Jumlah celah'), 2);
    await lab.set(T('Distance between slits d (µm)', 'Jarak antarcelah d (µm)'), 50);
    await lab.set(T('Slit width a (µm)', 'Lebar celah a (µm)'), 100);
    await expect(lab.slider(T('Distance between slits d (µm)', 'Jarak antarcelah d (µm)'))).toHaveValue('110');
    await lab.clean();
  });

  test(`photoelectric current stops at the same voltage for any brightness (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'photoelectric', '&metal=potassium&frequency-1014-hz=10&intensity=3');
    for (const [V, current] of [[0, '30.00'], [1.85, '0.00']]) {
      await lab.set(T('Stopping voltage (V)', 'Tegangan penghenti (V)'), V);
      await lab.record();
      expect((await lab.cells())).toContain(lab.n(current));
    }
    await lab.clean();
  });

  test(`double slit records the pupil’s own markers only (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'double-slit', '&d=0.25&lambda=500');
    await lab.record();
    await expect(lab.rows).toHaveCount(0);
    await lab.set(T('Slit width a (μm)', 'Lebar celah a (μm)'), 200);
    await lab.set(T('Slit separation d (mm)', 'Jarak antarcelah d (mm)'), 0.1);
    await expect(lab.slider(T('Slit width a (μm)', 'Lebar celah a (μm)'))).toHaveValue('90');
    await page.locator('.handle-a11y__btn').last().focus();
    await page.keyboard.press('ArrowRight');
    await lab.record();
    await expect(lab.rows).toHaveCount(1);
    await lab.clean();
  });
}
