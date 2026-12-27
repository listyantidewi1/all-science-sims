import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Neuron Action Potential, Epidemic on a Network.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/biology/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/biology/${id}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)'), controls = page.locator('.sim-controls');
  return {
    n: (s) => (locale === 'id' ? s.replaceAll('.', ',') : s),
    set: (name, value) => controls.getByRole('slider', { name, exact: true }).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value),
    pick: (name, value) => controls.getByRole('combobox', { name, exact: true }).selectOption(value),
    async row() { await page.locator('.lab-record').first().evaluate((el) => el.click()); return rows.last().locator('td').allTextContents(); },
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('the axon fires fully or not at all', async () => {
  const { axon } = await model('action-potential');
  const run = (change, f = 1) => axon({ part: 'pulse', strength: 20, second: 'none', gap: 10, bath: 'known', sodium: 100, drug: 'none', steady: 10, ...change }, f);
  expect(run({ strength: 0 }).path.every((p) => Math.abs(p.V + 65) < 0.05)).toBe(true);
  for (let strength = 0; strength <= 13; strength++) expect(run({ strength }).first).toBeLessThan(-55);
  for (let strength = 14; strength <= 60; strength++) { const { first, spikes } = run({ strength }); expect(spikes).toBe(1); expect(first).toBeGreaterThan(36); expect(first).toBeLessThan(42); }
  // Peaks measured by Hodgkin and Katz (1949): about 40 mV in sea water, 19 with 50 %, 31 with 71.5 %, 49 with 156 % sodium.
  const peak = (sodium) => run({ strength: 40, sodium }).first;
  for (const [sodium, measured] of [[100, 40], [50, 19], [70, 31], [150, 49]]) expect(Math.abs(peak(sodium) - measured)).toBeLessThan(7);
  expect(run({ strength: 40, bath: 'x' }).first).toBe(peak(70));
  const again = (second) => { for (let gap = 4; gap <= 25; gap++) if (run({ second, gap }).spikes === 2) return gap; return null; };
  expect([again('same'), again('double')]).toEqual([15, 12]);
  expect(run({ drug: 'a', strength: 60 }).spikes).toBe(0);
  const above = (drug) => run({ drug }).path.filter((p) => p.V > 0).length / 10; expect(above('b')).toBeGreaterThan(3 * above('none'));
  expect([5, 10, 20, 40].map((steady) => run({ part: 'steady', steady }).spikes)).toEqual([1, 14, 17, 22]);
  // A finer look at the same film never changes what has already happened.
  expect(run({}, 0.2).first).toBeCloseTo(39.3, 1); expect(run({}, 0.05).first).toBeLessThan(-64);
});

test('contacts and chance decide how far an illness gets', async () => {
  const { village, outbreak, epidemic, PEOPLE, ILL } = await model('network-epidemic');
  for (const kind of ['near', 'trips', 'mixed', 'stars']) for (let run = 1; run <= 10; run++) {
    const { ties } = village(kind, run); expect(ties).toHaveLength(PEOPLE);
    ties.forEach((list, i) => { expect(list).not.toContain(i); expect(new Set(list).size).toBe(list.length); for (const j of list) expect(ties[j]).toContain(i); });
    expect(ties.reduce((a, t) => a + t.length, 0) / PEOPLE).toBeCloseTo(4, 1);
  }
  for (const who of ['luck', 'friends', 'hubs']) for (const dose of [20, 90]) {
    const r = outbreak('stars', 30, dose, who, 3); expect(r.immune.filter(Boolean)).toHaveLength(dose * 2); expect(r.since.filter((d, i) => r.immune[i] && d < Infinity)).toEqual([]);
    r.since.forEach((day, i) => { if (day > 0 && day < Infinity) expect(r.ties[i].some((j) => r.since[j] < day && day <= r.since[j] + ILL)).toBe(true); }); // everybody caught it from an ill contact
  }
  expect(outbreak('mixed', 20, 0, 'luck', 4)).toEqual(outbreak('mixed', 20, 0, 'luck', 4));
  const ten = (change) => epidemic({ part: 'ten', ties: 'mixed', illness: 'known', catch: 20, dose: 0, who: 'luck', ...change }, 1);
  expect([2, 5, 10, 15, 20, 40].map((c) => ten({ catch: c }).mean)).toEqual([1.1, 3, 53.2, 116.6, 128.6, 175.6]);
  expect(ten({ illness: 'x' }).mean).toBe(ten({ catch: 12 }).mean);
  expect([ten({ ties: 'near', catch: 15 }).mean, ten({ ties: 'trips', catch: 15 }).mean]).toEqual([23.9, 128.2]);
  expect(['luck', 'friends', 'hubs'].map((who) => ten({ ties: 'stars', dose: 20, who }).mean)).toEqual([94.4, 10, 2.4]);
  expect([20, 40, 60, 80].map((dose) => ten({ dose }).mean)).toEqual([95.2, 56.6, 15.1, 1.8]);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);
  test(`action potential lab in ${locale}`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'action-potential', '&progress=100');
    expect((await row()).slice(1, 9)).toEqual([T('pulse', 'pulsa'), '10', '–', '100', T('none', 'tidak ada'), n('30.0'), n('-60.5'), '–']);
    const strength = T('Strength of the pulse', 'Kekuatan pulsa');
    await set(strength, 20); expect((await row())[7]).toBe(n('39.3'));
    await pick(T('Second pulse', 'Pulsa kedua'), 'same'); await set(T('Second pulse after (ms)', 'Pulsa kedua setelah (ms)'), 20); expect((await row())[8]).toBe(n('39.6'));
    await pick(T('Second pulse', 'Pulsa kedua'), 'none'); await set(strength, 40); await pick(T('Sea water around the axon', 'Air laut di sekitar akson'), 'x');
    const x = await row(); expect([x[4], x[7]]).toEqual(['X', n('32.3')]);
    await pick(T('Added substance', 'Zat yang ditambahkan'), 'a'); expect(Number((await row())[7].replace(',', '.'))).toBeLessThan(-40);
    await pick(T('Experiment', 'Percobaan'), 'steady'); await set(T('Time', 'Waktu'), 100); await set(T('Strength of the current', 'Kekuatan arus'), 40);
    expect((await row()).slice(1, 7)).toEqual([T('steady', 'tetap'), '40', '–', '100', T('none', 'tidak ada'), n('200.0')]);
    await clean();
  });

  test(`epidemic lab in ${locale}`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'network-epidemic', '&progress=100');
    expect((await row()).slice(1, 10)).toEqual([T('by chance', 'secara acak'), '15', '0', '–', '2', '100', '64', n('163.0'), '–']);
    await set(T('Village number', 'Nomor desa'), 1); expect((await row())[8]).toBe(n('1.0'));
    await pick(T('Experiment', 'Percobaan'), 'ten'); await pick(T('Illness', 'Penyakit'), 'x');
    const x = await row(); expect([x[2], x[8], x[9]]).toEqual(['X', n('104.1'), '7']);
    await pick(T('Illness', 'Penyakit'), 'known'); await set(T('Chance to infect a contact in a day (%)', 'Peluang menulari satu kontak per hari (%)'), 20); await pick(T('People meet', 'Orang bertemu'), 'stars');
    await set(T('Vaccinated beforehand (%)', 'Sudah divaksin (%)'), 20); await pick(T('Who gets the vaccine?', 'Siapa yang divaksin?'), 'hubs'); expect((await row())[8]).toBe(n('2.4'));
    await clean();
  });
}
