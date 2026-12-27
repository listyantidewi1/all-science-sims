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
      await setRange(stage,0,210);
      await record(stage);
      const step = stage.getByRole('button',{name:/\+1/});
      await expect(step).toBeVisible({timeout:1000});
      await expect(table(stage).locator('td').nth(2)).toHaveText('210');
      for (let i=1; i<=4; i++) {
        await step.click();
        await record(stage);
        const cells = table(stage).locator('tr').last().locator('td');
        await expect(cells.nth(1)).toHaveText(i*4 + local('.0',',0'));
        expect(Number((await cells.nth(4).innerText()).replace(',','.'))).toBeCloseTo(210 / 2**i, 0);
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
