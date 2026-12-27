import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce', hasTouch: true });
const setRange = (stage, index, value) => stage.locator('input[type=range]').nth(index).evaluate((el, v) => {
  el.value = v;
  el.dispatchEvent(new Event('input', { bubbles: true }));
}, value);
for (const id of [false, true]) {
  const local = (en, ind) => id ? ind : en;
  async function open(page, path) {
    await page.goto((id ? '/id/' : '/') + path + '/?autostart=1');
    const stage = page.locator('.sim-stage');
    await expect(stage.locator('canvas').first()).toBeVisible();
    return stage;
  }
  const record = stage => stage.locator('.lab-record').first().click();
  const table = stage => stage.locator('.lab-panel tbody');
  test.describe(id ? 'Indonesian' : 'English', () => {
    test('exact points, hidden fit and nonunique slope', async ({page}) => {
      const stage = await open(page,'data-science/linear-regression');
      const controls = stage.locator('.sim-controls');
      const readout = stage.locator('.sim-readout');
      const clear = controls.getByRole('button',{name:local('Clear','Kosongkan'),exact:true});
      await clear.press('Enter');
      const add = controls.getByRole('button',{name:local('Add point','Tambah titik')});
      const x = controls.getByRole('textbox',{name:local('New x','x baru')});
      const y = controls.getByRole('textbox',{name:local('New y','y baru')});
      await expect(add).toBeVisible({timeout:1200});
      async function point(a,b) {
        await x.fill(String(a));
        await y.fill(String(b));
        await add.press('Enter');
      }
      for (const [i,j] of [[1,2],[2,3],[3,5],[4,6],[5,8]]) await point(i,j);
      const show = controls.getByRole('checkbox').last();
      await show.uncheck();
      await expect(readout).not.toContainText(/1[.,]50x/);
      await show.check();
      await expect(readout).toContainText(local('1.50x + 0.30','1,50x + 0,30'));
      await record(stage);
      await expect(table(stage).locator('td').nth(7)).toHaveText(local('0.300','0,300'));
      await clear.click();
      await point(2,1);
      await point(2,5);
      await expect(readout).toContainText(local('different x','x berbeda'));
      await record(stage);
      await expect(table(stage).locator('tr').last().locator('td').nth(5)).toHaveText('–');
      await controls.getByRole('textbox',{name:'x 2',exact:true}).fill(local('2.5','2,5'));
      await controls.getByRole('textbox',{name:'x 2',exact:true}).press('Tab');
      await expect(readout).toContainText(local('8.00x','8,00x'));
      await controls.getByRole('button',{name:local('Remove point 2','Hapus titik 2')}).click();
      await expect(controls.getByRole('textbox',{name:'x 2',exact:true})).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    });
    test('hidden sample keeps its class out of records and CSV', async ({page}) => {
      const stage = await open(page, 'chemistry/natural-indicators');
      await stage.locator('.sim-controls select').nth(1).selectOption('mystery');
      await record(stage);
      const answer = /Acid|Asam/i;
      await expect(table(stage)).toContainText(/Mystery|misteri/);
      await expect(table(stage)).not.toContainText(answer, {timeout: 800});
      const download = page.waitForEvent('download');
      await stage.locator('.lab-panel').getByRole('button',{name:/CSV/i}).click();
      expect(await readFile(await (await download).path(), 'utf8')).not.toMatch(answer);
      await page.reload();
      await expect(table(stage)).toContainText(/Mystery|misteri/);
      await expect(table(stage)).not.toContainText(answer);
    });
    test('a market cannot record negative trade', async ({page}) => {
      const stage = await open(page,'social-science/supply-demand');
      await record(stage);
      await expect(table(stage)).toContainText(local('50.00','50,00'));
      await setRange(stage,0,30);
      await setRange(stage,2,60);
      await record(stage);
      await expect(table(stage)).not.toContainText(/-16[.,]67/, {timeout:800});
      await expect(table(stage)).toContainText(local('No trade','Tidak ada transaksi'));
      const cells = table(stage).locator('tr').last().locator('td');
      await expect(cells.nth(5)).toHaveText('–');
      await expect(cells.nth(6)).toHaveText(local('0.00','0,00'));
      await setRange(stage,0,100);
      await setRange(stage,2,10);
      await stage.locator('.sim-controls select').first().selectOption('ceiling');
      await setRange(stage,4,30);
      await record(stage);
      await expect(cells.nth(10)).toHaveText(local('45.00','45,00'));
      await expect(cells.nth(11)).toHaveText(local('25.00','25,00'));
      await setRange(stage,4,0);
      await record(stage);
      await expect(cells.nth(10)).toHaveText(local('100.00','100,00'));
      await expect(cells.nth(11)).toHaveText(local('0.00','0,00'));
    });
    test('contact gates both velocities and Record', async ({page}) => {
      const stage = await open(page,'physics/collisions-2d');
      await record(stage);
      await expect(table(stage)).not.toContainText(/1[.,]44/, {timeout:800});
      await expect(stage.locator('canvas').first()).not.toHaveAttribute('aria-label', /1[.,]44/);
      await setRange(stage,0,50);
      await record(stage);
      await expect(table(stage)).toContainText(/1[.,]44/);
      await setRange(stage,1,-0.18);
      await expect(stage.locator('canvas').first()).not.toHaveAttribute('aria-label', /1[.,]44/);
    });
    test('unison has no beat period', async ({page}) => {
      const stage = await open(page,'music/beat-frequencies');
      await stage.getByRole('button',{name:/f₂/}).click();
      await expect(stage.locator('.sim-readout')).toContainText(local('No beats','Tidak ada layangan'), {timeout:1200});
      await record(stage);
      await expect(table(stage).locator('td').nth(4)).toHaveText('–');
    });
    test('decay can be sampled at zero and at exact half-lives', async ({page}) => {
      const stage = await open(page,'chemistry/radioactive-decay');
      // The ranges are: time passed (0 to 50 hours), nuclei at the start, sample number.
      await setRange(stage,1,1000);
      await setRange(stage,0,0);
      await record(stage);
      await expect(table(stage).locator('td').nth(6)).toHaveText('1000');
      for (let i=1; i<=4; i++) {
        await setRange(stage,0,i*12);
        await record(stage);
        const cells = table(stage).locator('tr').last().locator('td');
        await expect(cells.nth(3)).toHaveText(i*6 + local('.00',',00'));
        expect(Math.abs(Number(await cells.nth(6).innerText()) - 1000 / 2**i)).toBeLessThan(60);
      }
    });
    test('memory accepts exactly one full answer per trial and separates directions', async ({page}) => {
      await page.addInitScript(() => { Math.random = () => 0.42; });
      const stage = await open(page,'cognitive-science/digit-span');
      const submit = stage.getByRole('button',{name:/Submit|Kirim/});
      const input = stage.locator('input[type=text]');
      const mode = stage.locator('select').first();
      const start = stage.getByRole('button',{name:/Start trial|Mulai percobaan/});
      await expect(submit).toBeDisabled();
      await setRange(stage,0,3);
      await setRange(stage,1,300);
      await start.press('Enter');
      await expect(mode).toBeDisabled();
      await expect(input).toBeEnabled();
      await input.fill('44');
      await expect(submit).toBeDisabled();
      await input.press('4');
      await input.press('Enter');
      await expect(submit).toBeDisabled();
      await expect(stage.locator('.sim-readout')).toContainText('1/1');
      await expect(stage.locator('input[type=range]').first()).toHaveValue('4');
      await mode.selectOption('backward');
      await start.click();
      await expect(input).toBeEnabled();
      await input.fill('0000');
      await submit.click();
      await expect(stage.locator('.sim-readout')).toContainText('0/1');
      await expect(stage.locator('.sim-readout')).toContainText('1/1');
    });
    test('Stroop waits for a deliberate start', async ({page}) => {
      const stage = await open(page,'psychology/stroop-test');
      const red = stage.getByRole('button',{name:id ? 'MERAH' : 'RED',exact:true});
      const start = stage.getByRole('button',{name:/Start block|Mulai sesi/});
      const canvas = stage.locator('canvas').first();
      const mode = stage.locator('.sim-controls select').first();
      await expect(red).toBeDisabled();
      await start.click();
      await expect(red).toBeEnabled();
      await mode.selectOption('congruent');
      await expect(red).toBeDisabled();
      await expect(canvas).toHaveAttribute('aria-label', /Choose|Pilih/);
      await start.press('Enter');
      for (let i = 0; i < 10; i++) {
        await expect(red).toBeEnabled();
        const [word, ink] = (await canvas.getAttribute('aria-label')).split(/ · (?:Ink|Tinta) /);
        expect(word).toBe(ink);
        const response = i === 0 ? local('RED','MERAH') === ink ? local('BLUE','BIRU') : local('RED','MERAH') : ink;
        await stage.getByRole('button',{name:response,exact:true}).click();
      }
      await record(stage);
      const cells = table(stage).locator('td');
      await expect(cells.nth(4)).toHaveText('10');
      await expect(cells.nth(3)).toHaveText('–');
      await expect(cells.nth(6)).toHaveText('–');
      await stage.getByRole('button',{name:/Reset trials|Atur ulang/}).click();
      await expect(red).toBeDisabled();
    });
  });
}

for (const id of [false, true]) {
  test('rounded arrival gaps are estimates ' + (id ? 'ID' : 'EN'), async ({page}) => {
    await page.goto((id ? '/id' : '') + '/earth-space/earthquake-waves/?autostart=1&speed=30');
    const stage = page.locator('.sim-stage');
    await expect(stage.locator('.lab-panel')).toContainText('≈ 8 km/s');
    await stage.getByRole('button',{name:id ? 'Gempa!' : 'Quake!',exact:true}).click();
    const record = stage.locator('.lab-record').first();
    await expect(async () => {
      await record.click();
      await expect(stage.locator('.lab-panel tbody td').nth(5)).toHaveText('225',{timeout:350});
    }).toPass({timeout:12000, intervals:[500]});
    await expect(stage.locator('.lab-panel tbody td').nth(4)).toHaveText('28');
    await stage.getByRole('button',{name:id ? 'Atur ulang' : 'Reset', exact:true}).click();
  });
}

for (const id of [false, true]) {
  test('box length does not count waits above the median ' + (id ? 'ID' : 'EN'), async ({page}) => {
    const { summary } = await import('../src/sims/data-science/box-plot/model.js');
    const waits = [2, 3, 3, 3, 6];
    const { q1, med, q3 } = summary(waits);
    expect(q3.value - med.value).toBe(3 * (med.value - q1.value));
    expect(waits.filter(v => v > med.value)).toEqual([6]);

    await page.goto((id ? '/id' : '') + '/data-science/box-plot/?autostart=1');
    await page.locator('.learn__section').filter({ has: page.locator('.quiz') }).locator('summary').click();
    const option = page.locator('.quiz__option').filter({hasText: id ? 'Sebagian besar orang' : 'Most people waited'});
    await option.click();
    await expect(option).toHaveClass(/is-wrong/);
    await expect(option.locator('.quiz__why')).toContainText(waits.join(', '));
    await expect(option.locator('.quiz__why')).toContainText(id ? 'Hanya 6' : 'Only 6');
  });
}
