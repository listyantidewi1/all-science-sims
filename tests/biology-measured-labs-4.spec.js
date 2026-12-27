import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Plant Growth Responses, Mutations, Gel Electrophoresis, Hardy-Weinberg.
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

test('auxin on the shaded side bends the seedling', async () => {
  const { lamp, block, turned, curve } = await model('plant-tropisms');
  const bend = (tip, light = 'side', f = 1) => lamp({ tip, light }, f).bend;
  for (const tip of ['whole', 'sleeve', 'jelly', 'lit']) expect(bend(tip)).toBeCloseTo(40.2, 1);
  for (const tip of ['cut', 'cap', 'shade']) expect(bend(tip)).toBe(0);
  expect(bend('whole', 'none')).toBe(0); expect(bend('whole', 'side', 0.5)).toBeCloseTo(28.6, 1);
  // Measured with indole-3-acetic acid: 25, 50 and 100 µg/L gave about 3.5 to 4, 8 and 16 degrees.
  expect([0, 25, 50, 100].map(curve)).toEqual([0, 4, 8, 16]); expect(curve(200)).toBeLessThan(20); expect(curve(101) - curve(100)).toBeCloseTo(0.16, 2);
  const found = (jelly) => block({ jelly }).bend / 0.16;
  expect(found('shaded') / found('lit')).toBeCloseTo(57 / 27, 6); expect(found('dark')).toBeCloseTo(60, 6); expect((found('shaded') + found('lit')) / (2 * found('dark'))).toBeCloseTo(0.84, 6);
  const flat = (plant, f = 1) => turned({ plant }, f);
  expect(flat('whole').shoot).toBeCloseTo(82.1, 1); expect(flat('whole').root).toBeCloseTo(-87.9, 1); expect(flat('root').root).toBe(0); expect(flat('root').shoot).toBeGreaterThan(80); expect(flat('shoot').shoot).toBe(0); expect(flat('spin').shoot).toBe(0);
});

test('changes in the beta-globin gene have the known effects', async () => {
  const { GENE, CODONS, mutate, protein } = await model('mutations');
  expect(GENE).toHaveLength(444);
  expect(protein(GENE)).toHaveLength(147); expect(protein(GENE).slice(0, 8).join(' ')).toBe('Met Val His Leu Thr Pro Glu Glu'); expect(protein(GENE).slice(-3).join(' ')).toBe('Lys Tyr His');
  const make = (kind, codon, place, base = 'A') => { const r = mutate({ part: 'make', kind, codon, place: 'b' + place, base }); return [r.length, r.other]; };
  expect(make('swap', 7, 2, 'T')).toEqual([147, 1]); expect(make('swap', 7, 3, 'A')).toEqual([147, 0]); expect(make('swap', 7, 1, 'T')).toEqual([6, 0]);
  expect([make('cut1', 7, 1), make('cut2', 7, 1), make('cut3', 7, 1)]).toEqual([[18, 12], [21, 15], [146, 0]]);
  expect([40, 100, 140].map((n) => make('cut1', n, 1))).toEqual([[60, 21], [157, 58], [157, 18]]); expect(make('swap', 40, 1, 'T')[0]).toBe(39);
  expect(make('add', 10, 1, 'G')[0]).toBe(22);                      // codons 8/9 (+G) of beta-thalassaemia: translation ends at codon 22
  expect(['a', 'b', 'c'].map((person) => { const r = mutate({ part: 'people', person }); return [r.length, r.other]; })).toEqual([[147, 1], [60, 24], [15, 0]]);
  for (const kind of ['swap', 'add', 'cut1', 'cut2', 'cut3']) for (let codon = 2; codon <= CODONS + 1; codon++) for (const place of [1, 2, 3]) for (const base of 'ACGT') { // always ends at a real stop codon
    const r = mutate({ part: 'make', kind, codon, place: 'b' + place, base }); expect(3 * r.length + 3 <= r.dna.length && r.other >= 0 && ['TAA', 'TAG', 'TGA'].includes(r.dna.slice(3 * r.length, 3 * r.length + 3))).toBe(true);
  }
});

test('short pieces of DNA run ahead and copies double', async () => {
  const { gel, distance, pcr, copies, LADDER } = await model('gel-electrophoresis');
  const run = LADDER.map((n) => distance(n, 2, 5, 120)); for (let i = 1; i < run.length; i++) expect(run[i]).toBeLessThan(run[i - 1]);
  expect(run[0]).toBeCloseTo(71.2, 1); expect(distance(500, 2, 10, 60)).toBeCloseTo(distance(500, 2, 5, 120), 9); expect(distance(3000, 1, 5, 120) / distance(1500, 1, 5, 120)).toBeLessThan(0.75);
  expect(distance(175, 1, 5, 60) - distance(201, 1, 5, 60)).toBeLessThan(1); expect(distance(175, 2, 5, 120) - distance(201, 2, 5, 120)).toBeGreaterThan(2);
  const lanes = (enzyme) => { const { bands } = gel({ part: 'family', gel: 'g2', field: 5, enzyme, ruler: 0 }, 1); return ['father', 'mother', 'one', 'two'].map((k) => bands[k].map((b) => b.pairs).join('+')); };
  expect(lanes('yes')).toEqual(['376+201+175', '376+201+175', '201+175', '376']); expect(lanes('no')).toEqual(['376', '376', '376', '376']);
  expect(copies(1, 20)).toBeCloseTo(2 ** 20, -1); const first = (tube) => { for (let c = 0; ; c++) if (pcr({ tube }, c / 40).seen) return c; };
  expect(['one', 'ten', 'hundred', 'thousand', 'sample'].map(first)).toEqual([35, 32, 28, 25, 26]);
});

test('Hardy-Weinberg numbers, chance and selection', async () => {
  const { counted, islands, selection } = await model('hardy-weinberg');
  expect(counted('a', 0.6).expected.map(Math.round)).toEqual([360, 480, 160]); expect(counted('b', 0.6).expected.map(Math.round)).toEqual([360, 480, 160]);
  const { seen, expected } = counted('adults', 21723 / 24774), ratio = seen.map((v, i) => v / expected[i]), best = Math.max(...ratio);
  expect(ratio.map((v) => Math.round(100 * v / best) / 100)).toEqual([0.88, 1, 0.14]);
  const end = (start, wAA, wAa, waa, f = 1) => selection({ start, wAA, wAa, waa }, f).p;
  for (const start of [0.1, 0.5, 0.99]) expect(end(start, 0.88, 1, 0.14)).toBeCloseTo(0.86 / (0.12 + 0.86), 3); expect(end(0.3, 1, 1, 1)).toBeCloseTo(0.3, 9); expect(end(0.5, 0, 0, 0)).toBe(0.5);
  expect([0, 0.25, 0.5, 1].map((f) => +end(0.88, 1, 1, 0.14, f).toFixed(3))).toEqual([0.88, 0.966, 0.98, 0.989]);
  // Without selection the mean of many islands stays, and the variety left after t generations is (1 − 1/2N)^t.
  const all = (size, f) => Array.from({ length: 60 }, (_, k) => islands({ size, start: 0.5, round: k + 1 }, f).now).flat(), mean = (list) => list.reduce((a, b) => a + b) / list.length;
  expect(Math.abs(mean(all('n100', 0.5)) - 0.5)).toBeLessThan(0.04); expect(Math.abs(mean(all('n100', 0.5).map((p) => 4 * p * (1 - p))) - (1 - 1 / 200) ** 50)).toBeLessThan(0.05); expect(Math.abs(mean(all('n10', 0.1).map((p) => 4 * p * (1 - p))) - (1 - 1 / 20) ** 10)).toBeLessThan(0.05);
  expect(['n10', 'n100', 'n1000'].map((size) => islands({ size, start: 0.5, round: 1 }, 1).fixed)).toEqual([10, 1, 0]);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);
  test(`plant tropisms ${locale}: cap, blocks and a seedling laid flat`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'plant-tropisms', '&progress=100');
    expect((await row())[5]).toBe(n('40.2')); await pick(T('Seedling', 'Kecambah'), 'cap'); expect((await row())[5]).toBe(n('0.0'));
    await pick(T('Experiment', 'Percobaan'), 'block'); await set(T('Auxin in the jelly (µg/L)', 'Auksin di dalam agar (µg/L)'), '80'); expect((await row()).slice(4, 6)).toEqual(['80', n('12.8')]);
    await pick(T('Jelly', 'Agar'), 'lit'); expect((await row()).slice(4, 6)).toEqual(['?', n('5.2')]);
    await pick(T('Experiment', 'Percobaan'), 'turn'); await set(T('Time', 'Waktu'), '100'); expect((await row()).slice(5, 7)).toEqual([n('82.1'), n('87.9')]); await clean();
  });
  test(`mutations ${locale}: swap, loss and three people`, async ({ page }) => {
    const { set, pick, row, clean } = await open(page, locale, 'mutations');
    await pick(T('Base in the codon', 'Basa dalam kodon'), 'b2'); await pick(T('New base', 'Basa baru'), 'T'); expect((await row()).slice(4, 8)).toEqual(['GAG Glu', 'GTG Val', '147', '1']);
    await pick(T('Change', 'Perubahan'), 'cut1'); await pick(T('Base in the codon', 'Basa dalam kodon'), 'b1'); expect((await row()).slice(5, 8)).toEqual(['AGG Arg', '18', '12']);
    await pick(T('Experiment', 'Percobaan'), 'people'); await set(T('Codon', 'Kodon'), '27'); expect((await row()).slice(2, 8)).toEqual(['?', '27', 'GAG', 'AAG', '–', '–']); await clean();
  });
  test(`gel electrophoresis ${locale}: ladder, family and copies`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'gel-electrophoresis', '&progress=100');
    await set(T('Ruler (mm)', 'Penggaris (mm)'), '42'); expect((await row()).slice(4, 6)).toEqual([n('42.0'), '500']); await set(T('Ruler (mm)', 'Penggaris (mm)'), '39'); expect((await row())[5]).toBe('–');
    await pick(T('Experiment', 'Percobaan'), 'family'); await pick(T('Enzyme that cuts DNA', 'Enzim pemotong DNA'), 'yes'); await clean();
    await pick(T('Experiment', 'Percobaan'), 'copy'); await set(T('Progress', 'Kemajuan'), '62.5'); expect((await row()).slice(6, 8)).toEqual(['25', T('no', 'tidak')]);
    await pick(T('DNA at the start', 'DNA pada awal'), 'thousand'); expect((await row()).slice(6, 8)).toEqual(['25', T('yes', 'ya')]); await clean();
  });
  test(`Hardy-Weinberg ${locale}: count, islands and selection`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'hardy-weinberg');
    await pick(T('People counted', 'Orang yang dihitung'), 'adults'); await set(T('Your p', 'Nilai p-mu'), '0.877'); const list = (s) => (locale === 'id' ? s.replaceAll(',', '.') : s);
    expect((await row()).slice(4, 6)).toEqual([list('9,365 / 2,993 / 29'), list('9,527 / 2,672 / 187')]);
    await pick(T('Experiment', 'Percobaan'), 'drift'); await set(T('Generations', 'Generasi'), '100'); expect((await row())[7]).toBe('10');
    await pick(T('Experiment', 'Percobaan'), 'choose'); await set(T('Children of AA (1 = most)', 'Anak dari AA (1 = terbanyak)'), '0.88'); await set(T('Generations', 'Generasi'), '100'); expect((await row())[2]).toBe(n('0.878')); await clean();
  });
}
