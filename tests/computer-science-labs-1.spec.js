import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil finds the rule: Flowchart Runner, Pixels and Colour, Turtle Graphics, Linear vs Binary Search.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/computer-science/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/computer-science/${id}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)'), controls = page.locator('.sim-controls');
  return {
    rows,
    set: (name, value) => controls.getByRole('slider', { name, exact: true }).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value),
    pick: (name, value) => page.getByRole('combobox', { name, exact: true }).selectOption(value),
    press: (name) => page.locator('.sim-stage').getByRole('button', { name, exact: true }).click(),
    async row() { await page.locator('.lab-record').first().evaluate((el) => el.click()); return (await rows.last().locator('td').allTextContents()).slice(1, -1); },
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('the flowcharts calculate what they should, and the faulty one fails in one case only', async () => {
  const { CHARTS, LIMIT, run } = await model('flowchart-runner');
  const out = (key, inputs) => run(key, inputs).steps.flatMap((s) => s.out).map((o) => o.en ?? o);
  for (let n = 0; n <= 50; n++) { expect(out('sum', { n })).toEqual([(n * (n + 1)) / 2]); expect(run('sum', { n }).steps).toHaveLength(3 * n + 6); }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const wrong = [];
  for (let a = 0; a <= 99; a++) for (let b = 0; b <= 99; b++) {
    const r = run('gcd', { a, b }), never = (a === 0) !== (b === 0);
    if (r.stopped !== never || (!never && (r.steps.at(-2).out[0] !== gcd(a, b) || r.steps.length >= LIMIT))) wrong.push([a, b]);
  }
  for (let a = 0; a < 9; a++) for (let b = 0; b < 9; b++) for (let c = 0; c < 9; c++) {
    const most = Math.max(a, b, c);
    if (out('max3', { a, b, c })[0] !== most || (out('bug', { a, b, c })[0] !== most) !== (b < c && c < a)) wrong.push([a, b, c]);
  }
  expect(wrong).toEqual([]);
  for (const n of [0, 5, 23, 99, 407, 9999]) expect(out('x', { n })).toEqual([[...String(n)].reduce((t, d) => t + Number(d), 0)]);
  expect(out('fizzbuzz', { n: 15 }).join(' ')).toBe('1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz');
  for (const chart of Object.values(CHARTS)) for (const block of chart.nodes) for (const l of ['en', 'id']) expect(chart.pseudo[l][block.line]).toBeTruthy();
});

test('a picture is bytes, and only one width shows File X', async () => {
  const { bytes, stored, FILE_X, rowsOf, smiley, resample } = await model('pixels-rgb');
  expect([[8, 24], [16, 24], [32, 24], [32, 8], [32, 1]].map(([n, d]) => bytes(n, n, d))).toEqual([192, 768, 3072, 1024, 128]);
  expect(stored([200, 100, 50], 24).bits).toBe('11001000 01100100 00110010');
  expect(stored([255, 255, 255], 8)).toEqual({ bits: '11111111', rgb: [255, 255, 255] });
  expect(FILE_X).toHaveLength(192); expect(rowsOf(12)).toBe(16);
  // How many neighbours above each other are equal: the right width stands out from all others.
  const same = (w) => FILE_X.filter((b, i) => i >= w && b === FILE_X[i - w]).length / (192 - w);
  const best = Array.from({ length: 29 }, (_, i) => i + 4).sort((a, b) => same(b) - same(a))[0];
  expect(best).toBe(12);
  for (const n of [8, 16, 32]) { expect(smiley(n)).toHaveLength(n * n); expect(resample(smiley(n), n, 16)).toHaveLength(256); }
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`flowchart: the pupil is the computer, then counts blocks (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'flowchart-runner', '&alg=sum&mode=you&n=2'), step = T('Step', 'Langkah');
    const box = page.getByRole('textbox', { name: 'sum', exact: false }).or(page.locator('.fcr-ask input')).first(), ask = page.locator('.fcr-ask');
    await page.locator('.lab-record').first().evaluate((el) => el.click());
    await expect(lab.rows).toHaveCount(0); // nothing to record before End
    for (let i = 0; i < 3; i++) await lab.press(step);
    const answers = [T('Yes', 'Ya'), 1, 2, T('Yes', 'Ya'), 3, 3, T('No', 'Tidak')];
    for (const [i, a] of answers.entries()) {
      await expect(ask).toBeVisible();
      if (typeof a === 'string') { await ask.getByRole('button', { name: a, exact: true }).click(); continue; }
      if (i === 1) { await box.fill('7'); await box.press('Enter'); await expect(ask).toContainText(T('Not yet', 'Belum tepat')); }
      await box.fill(String(a)); await box.press('Enter');
    }
    await lab.press(step); await lab.press(step);
    expect(await lab.row()).toEqual([T('Sum of 1 to n', 'Jumlah 1 sampai n'), '2', '–', '–', '3', '12', '6/7']);
    await lab.pick(T('Who carries out the blocks?', 'Siapa yang menjalankan blok?'), 'computer');
    await lab.pick(T('Flowchart', 'Diagram alir'), 'gcd');
    await page.locator('[data-key=a]').fill('0'); await page.locator('[data-key=b]').fill('250'); await page.locator('[data-key=b]').blur();
    await expect(page.locator('[data-key=b]')).toHaveValue('99');
    await lab.press(T('To the end', 'Sampai akhir'));
    expect(await lab.row()).toEqual([T('GCD by subtraction', 'FPB dengan pengurangan'), '0', '99', '–', '–', '> 400', '–']);
    await lab.clean();
  });

  test(`pixels: match a colour, paint and find the width (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'pixels-rgb'), canvas = page.locator('.sim-stage canvas').first();
    for (const [name, v] of [[T('Red', 'Merah'), 200], [T('Green', 'Hijau'), 100], [T('Blue', 'Biru'), 50]]) await lab.set(name, v);
    // Now nothing separates the two patches: the same colour left and right of the border.
    await expect.poll(() => canvas.evaluate((c) => { const g = c.getContext('2d'), y = Math.round(c.height * 0.75), at = (x) => [...g.getImageData(Math.round(c.width * x), y, 1, 1).data].join(); return [at(0.3), at(0.7)]; })).toEqual(['200,100,50,255', '200,100,50,255']);
    expect(await lab.row()).toEqual(['A', '200', '100', '50', '–', '–', '–', '–']);
    await lab.pick(T('Part', 'Bagian'), 'paint');
    await lab.press(T('Clear', 'Hapus'));
    await canvas.focus(); await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter');
    await expect(page.locator('.pxl')).toContainText('11001000 01100100 00110010');
    await canvas.tap({ position: { x: 180, y: 180 } });
    await expect(page.locator('.pxl')).toContainText('11001000 01100100 00110010');
    await lab.pick(T('Bits for each pixel', 'Bit untuk setiap piksel'), '1');
    expect((await lab.row()).slice(4)).toEqual(['16', '16', '1', '32']);
    await lab.pick(T('Part', 'Bagian'), 'file');
    await lab.set(T('Pixels in one row', 'Piksel dalam satu baris'), 12);
    expect((await lab.row()).slice(4)).toEqual(['12', '16', '1', '24']);
    await lab.clean();
  });

  test(`turtle: the turn that closes a shape and the mystery star (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'turtle-graphics', '&program=polygon'), code = page.locator('.sim-stage textarea').first();
    const end = page.locator('.sim-stage').getByRole('button', { name: T(/^Instant/, /^Langsung/) });
    const change = async (pairs) => { let s = await code.inputValue(); for (const [a, b] of pairs) { expect(s).toMatch(a); s = s.replace(a, b); } await code.fill(s); await end.click(); };
    await expect(code).not.toHaveValue(/360/); // the rule is for the pupil to find
    await change([[/n = 6/, 'n = 5'], [/= 60/, '= 72']]);
    expect(await lab.row()).toEqual([T('2. Regular polygon (n sides) (changed)', '2. Segi-n beraturan (diubah)'), '5', '0', '5', '72', '360', '1']);
    await lab.pick('Program', 'mystery');
    await change([[/= 5/, '= 9'], [/= 100/, '= 160']]);
    expect((await lab.row()).slice(1)).toEqual(['9', '0', '9', '160', '1440', '4']);
    // The finished star covers the grey one: no other shape does.
    const grey = () => page.locator('.sim-stage canvas').first().evaluate((c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let red = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 1] < 60) red++; return red; });
    expect(await grey()).toBeGreaterThan(100);
    await lab.clean();
  });

  test(`search: doubling the cards and the hidden search (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'linear-binary-search', '&cards=numbers&n=8'), last = T('Last card', 'Kartu terakhir'), n = T('Number of cards n', 'Banyak kartu n');
    const end = page.locator('.sim-stage').getByRole('button', { name: T(/^End/, /^Akhir/) });
    await expect(page.locator('.lbs-chartw')).toBeHidden();
    const got = [];
    for (const k of [8, 16, 32, 64]) { await lab.set(n, k); await lab.press(last); await end.click(); got.push((await lab.row()).slice(2)); }
    const found = T('found', 'ketemu');
    expect(got).toEqual([['7', '8', '4', found, '2'], ['15', '16', '5', found, '2'], ['31', '32', '6', found, '2'], ['63', '64', '7', found, '2']]);
    await lab.press(T('Not in the list', 'Tidak ada di daftar')); await end.click();
    expect((await lab.row()).at(-1)).toBe('64');
    await lab.pick(T('Scenario', 'Skenario'), 'unsorted'); await end.click();
    const missed = await lab.row();
    expect([missed[1], missed[5]]).toEqual([T('not sorted', 'tidak urut'), T('missed it', 'terlewat')]);
    await page.locator('.lbs-after summary').click();
    await expect(page.locator('.lbs-chartw canvas')).toBeVisible();
    await lab.clean();
  });
}
