import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Chemical Bonding, Lewis Structures, Intermolecular Forces, Hydrocarbon Isomers.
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

test('only metals conduct as a solid, and only ions start when they melt', async () => {
  const { probe, SAMPLES } = await model('chemical-bonding');
  const at = (sample, temp) => probe({ sample, temp }), groups = {};
  for (const [id, q] of Object.entries(SAMPLES)) {
    const solid = at(id, q.melts - 1), liquid = q.boils > q.melts ? at(id, q.melts) : null;
    expect(solid.state).toBe('solid'); expect(at(id, q.boils).state).toBe('gas'); expect(at(id, q.boils).conducts).toBe(false);
    (groups[`${solid.conducts} ${liquid?.conducts ?? '-'}`] ??= []).push(id);
  }
  expect(groups).toEqual({ 'false true': ['nacl', 'mgo', 'lif', 'x'], 'true true': ['copper', 'sodium', 'aluminium', 'y'], 'false false': ['water', 'chlorine', 'hcl', 'hf', 'quartz'], 'false -': ['alcl3'] });
  expect(at('nacl', 20).dEN).toBeCloseTo(2.23, 9); expect(at('hf', 20).dEN).toBeCloseTo(1.78, 9); expect(at('x', 20).dEN).toBeNull();
});

test('a search over all drawings finds the known Lewis structures', async () => {
  const { count, MOLECULES, total } = await model('lewis-structures'), found = {};
  for (const [molecule, q] of Object.entries(MOLECULES)) {
    const many = q.groups.length > 1 ? 4 : 1; found[molecule] = [];
    for (let i = 0; i < 64 * many * many; i++) { const digit = (n) => Math.floor(i / 4 ** n) % 4, s = { molecule, middle: digit(0), b1: digit(1), l1: digit(2), b2: digit(3), l2: digit(4) }, r = count(s); if (r.verdict === 'fits') { found[molecule].push([s.middle, s.b1, s.l1, s.b2, s.l2].join('')); if (r.placed !== total(molecule)) throw new Error(molecule); if (molecule !== 'x' && r.atoms.reduce((sum, a) => sum + a.n * a.charge, 0) !== 0) throw new Error(`${molecule} is charged`); } }
    found[molecule].sort();
  }
  expect(found).toEqual({ h2o: ['21000'], nh3: ['11000'], ch4: ['01000'], o2: ['22200'], n2: ['13100'], hcl: ['31000'], co2: ['01331', '02222', '03113'], bf3: ['01313', '02213'], pcl5: ['01300'], so2: ['11322', '11331', '12213', '12222', '13113'], o3: ['11322', '12213'], x: ['11300'] });
});

test('the temperature stands still exactly as long as the heat of vaporisation lasts', async () => {
  const { heat, LIQUIDS } = await model('intermolecular-forces');
  for (const [liquid, q] of Object.entries(LIQUIDS)) {
    const all = heat({ liquid }), at = (kJ) => heat({ liquid }, kJ / all.total);
    expect(heat({ liquid }, 0).temp).toBe(q.melts); expect(at(all.start + 0.01).temp).toBe(q.boils); expect(at(all.end - 0.01).temp).toBe(q.boils); expect(all.end - all.start).toBeCloseTo(q.hv, 9);
    expect(at(all.start - 0.1).boiling).toBe(false); expect(at(all.end + 0.1).temp).toBeGreaterThan(q.boils); expect(at((all.start + all.end) / 2).gas).toBeCloseTo(0.5, 9);
  }
  // Trouton: about 85 J/mol K for liquids without hydrogen bonds, clearly more with them.
  const entropy = (id) => LIQUIDS[id].hv * 1000 / (LIQUIDS[id].boils + 273.15);
  for (const id of ['ch4', 'c2h6', 'c3h8', 'h2s', 'hcl', 'hbr', 'hi', 'y']) { expect(entropy(id)).toBeGreaterThan(70); expect(entropy(id)).toBeLessThan(90); }
  for (const id of ['h2o', 'methanol', 'x', 'nh3']) expect(entropy(id)).toBeGreaterThan(95);
});

test('every drawing keeps four bonds per carbon, and one substance has one name', async () => {
  const { build, limit, name, BOILS } = await model('hydrocarbon-isomers'), seen = {};
  for (let chain = 1; chain <= 7; chain++) for (let i = 0; i < 81; i++) for (const bond of ['single', 'double', 'triple']) for (let place = 1; place < 7; place++) {
    const s = { chain, bond, place, m1: i % 3, m2: Math.floor(i / 3) % 3, m3: Math.floor(i / 9) % 3, m4: Math.floor(i / 27) }, r = build(s), lost = { ene: 2, yne: 4, ane: 0 }[r.name.en.slice(-3)];
    if (r.C > 7 || r.hydrogens.some((n) => n < 0) || r.H !== 2 * r.C + 2 - lost) throw new Error(JSON.stringify(s));
    if ((seen[r.name.en] ??= `C${r.C}H${r.H}`) !== `C${r.C}H${r.H}`) throw new Error(r.name.en);
  }
  const alkanes = (n) => Object.values(seen).filter((f) => f === `C${n}H${2 * n + 2}`).length;
  expect([1, 2, 3, 4, 5, 6, 7].map(alkanes)).toEqual([1, 1, 1, 2, 3, 5, 8]); expect(Object.keys(BOILS).filter((k) => !seen[k])).toEqual([]);
  const row = (more) => ({ chain: 4, bond: 'single', place: 1, m1: 0, m2: 0, m3: 0, m4: 0, ...more });
  expect(name(row({ m1: 1 }))).toBe('pentane'); expect(name(row({ m3: 1 }), 'id')).toBe('2-metilbutana'); expect(name(row({ bond: 'double', place: 3 }))).toBe('but-1-ene'); expect(name(row({ m2: 1, m3: 2 }))).toBe('2,2,3-trimethylbutane');
  expect(limit(row({ chain: 3, m2: 2, bond: 'double' }), 'bond')).toEqual({ bond: 'single' }); expect(limit(row({ chain: 7, m2: 1 }), 'm2')).toEqual({ m2: 0 });
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`the lamp tells salt from metal, and X keeps its elements to itself (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'chemical-bonding'), temp = T('Temperature (°C)', 'Suhu (°C)'), on = T('on', 'menyala'), off = T('off', 'mati');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['NaCl', lab.n('2.23'), '20', T('solid', 'padat'), off]));
    await lab.set(temp, 900); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['900', T('liquid', 'cair'), on])); await lab.clean();
    await page.goto(`${home}/chemistry/chemical-bonding/?autostart=1&sample=x&temp=740`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['X', '?', on]));
    await expect(page.locator('.sim-controls').getByRole('combobox', { name: T('Show', 'Tampilkan'), exact: true })).toBeHidden(); await lab.clean();
  });

  test(`only a drawing that fits shows the measured angle (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'lewis-structures'), says = (s) => page.locator(`canvas[aria-label*="${s}"]`);
    await lab.set(T('Bonds to each atom 1', 'Ikatan ke tiap atom 1'), 1); await expect(says(T('Too few electrons', 'Elektronnya kurang'))).toHaveCount(1); await lab.record(); await expect(lab.rows).toHaveCount(0);
    await lab.set(T('Lone pairs on the central atom', 'Pasangan bebas pada atom pusat'), 2); await expect(says(lab.n('104.5'))).toHaveCount(1); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['H₂O', '1 + 1', '2', '0', lab.n('104.5'), '96'])); await lab.clean();
    await page.goto(`${home}/chemistry/lewis-structures/?autostart=1&molecule=co2&b1=3&l1=1&b2=1&l2=3`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['CO₂', '3 + 1', 'O +1, O −1', '180'])); await lab.clean();
  });

  test(`a boiling point is recorded only while the liquid boils (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'intermolecular-forces', '&progress=10');
    await expect(lab.rows).toHaveCount(0); await page.locator('.sim-controls').getByRole('combobox').first().selectOption('h2o'); await lab.record(); await expect(lab.rows).toHaveCount(0);
    await lab.set(T('Heating', 'Pemanasan'), 60); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['H₂O', lab.n('100.0'), lab.n('30.1')])); await lab.clean();
  });

  test(`two drawings with one boiling point are one molecule (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'hydrocarbon-isomers'), on = (i) => T(`CH₃ on carbon ${i}`, `CH₃ pada karbon ${i}`), says = (s) => page.locator(`canvas[aria-label*="${s}"]`);
    await lab.set(on(2), 1); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['CH₃–CH(CH₃)–CH₂–CH₃', 'C₅H₁₂', lab.n('27.8')])); await expect(says('methylbutane')).toHaveCount(0);
    await lab.set(on(2), 0); await lab.set(on(3), 1); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['CH₃–CH₂–CH(CH₃)–CH₃', lab.n('27.8')])); await lab.clean();
    await page.goto(`${home}/chemistry/hydrocarbon-isomers/?autostart=1&chain=4&m2=1&m3=1&names=show`); await expect(says(T('2,3-dimethylbutane', '2,3-dimetilbutana'))).toHaveCount(1); await lab.clean();
  });
}
