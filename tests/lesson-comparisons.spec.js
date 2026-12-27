import { expect, test } from '@playwright/test';
import { computeDispersal } from '../src/sims/biology/flower-pollination/model.js';

test.use({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' });
for (const id of [false, true]) {
  const prefix = id ? '/id' : '';
  const local = s => id ? s.replaceAll('.', ',') : s;
  test.describe(id ? 'ID' : 'EN', () => {
    test('AI draws belong to one distribution and the table agrees with softmax', async ({page}) => {
      await page.goto(prefix + '/computer-science/ai-next-word/?autostart=1');
      const controls = page.locator('.sim-controls');
      const prompt = controls.locator('select').first();
      const sliders = controls.locator('input[type=range]');
      const readout = page.locator('.sim-readout');
      const sample = controls.getByRole('button', {name: id ? 'Sampel 10×' : 'Sample 10×'});
      const record = page.locator('.lab-record').first();
      await sliders.nth(1).fill('1');
      await sample.click();
      await expect(readout).toContainText('10 / 10');
      await record.click();
      const rows = page.locator('.lab-panel tbody tr');
      await expect(rows.first().locator('td').nth(4)).toHaveText('10');
      await sliders.nth(1).fill('6');
      await expect(readout).toContainText(id ? 'Belum ada undian.' : 'No draws yet.');
      for (const [temp, prob, entropy] of [['0.2', '99.8', '0.02'], ['1', '66.5', '1.49'], ['2', '41.9', '2.19']]) {
        await sliders.first().fill(temp);
        await expect(readout).toContainText(id ? 'Belum ada undian.' : 'No draws yet.');
        await sample.click();
        await record.click();
        const cells = rows.last().locator('td');
        await expect(cells.nth(3)).toHaveText('10');
        await expect(cells.nth(6)).toHaveText(local(prob));
        await expect(cells.nth(7)).toHaveText(local(entropy));
      }
      for (const context of ['river', 'citybank']) {
        await prompt.selectOption(context);
        await expect(prompt.locator('option:checked')).toContainText(id ? 'bisa' : 'bank');
        await expect(readout).toContainText(id ? 'Belum ada undian.' : 'No draws yet.');
      }
      await prompt.selectOption('fact');
      await expect(readout).toContainText(id ? 'tiga' : 'three');
    });

    test('repeating digits are truncated and exact sixteenths retain precision', async ({page}) => {
      await page.goto(prefix + '/mathematics/fractions-decimals-percents/?autostart=1');
      const controls = page.locator('.sim-controls');
      await controls.locator('select').first().selectOption('2/3');
      const canvas = page.locator('.sim-stage canvas').first();
      await expect(canvas).toHaveAttribute('aria-label', new RegExp(local('0.666…')));
      await expect(canvas).toHaveAttribute('aria-label', new RegExp(local('66.6…%')));
      const sliders = controls.locator('input[type=range]');
      await sliders.nth(1).fill('16');
      await sliders.first().fill('1');
      await page.locator('.lab-record').first().click();
      const row = page.locator('.lab-panel tbody tr').first();
      await expect(row).toContainText(local('0.0625'));
      await expect(row).toContainText(local('6.25'));
    });
  });
}
test('matched wind trials support comparing both methods', () => {
  for (const [seed, expected] of [['wind', [0, 24]], ['explosive', [3.553, 4.547]]]) {
    for (const [i, wind] of [0, 6].entries()) {
      expect(computeDispersal(seed, wind, 3).distance).toBeCloseTo(expected[i], 3);
    }
  }
});
