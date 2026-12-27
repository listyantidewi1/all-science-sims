import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

for (const locale of ['en', 'id']) {
  const prefix = locale === 'id' ? '/id' : '';
  const labels = prefix ? ['Jelajahi', 'Selidiki', 'Tantangan'] : ['Explore', 'Investigate', 'Challenge'];
  test.describe(locale, () => {
    test('modes reuse the live worksheet and preserve reasoning', async ({ page }) => {
      await page.goto(prefix + '/physics/collisions-1d/');
      const bar = page.locator('.learning-switch');
      await expect(bar).toHaveCount(0);
      await page.locator('.sim-start__btn').click();
      await expect(bar.locator('button')).toHaveText(labels);
      const [explore, investigate, challenge] = await bar.locator('button').all();
      const slider = page.locator('.sim-controls input[type=range]').first();
      await slider.press('ArrowRight');
      const setting = await slider.inputValue();
      await investigate.press('Enter');
      await page.locator('.learning-guide button').first().press('Space');
      const prediction = page.locator('.lab-answer--predict');
      await expect(prediction).toBeFocused();
      await prediction.fill('v = 2 m/s');
      await challenge.tap();
      const panel = page.locator('.learning-challenge');
      const compare = panel.getByRole('button', {name: prefix ? 'Bandingkan jawaban' : 'Compare answers'});
      const draft = panel.locator('textarea:visible');
      await draft.fill('   ');
      await expect(compare).toBeDisabled();
      await expect(panel.locator('.learning-example:visible')).toHaveCount(0);
      await panel.locator('summary:visible').press('Enter');
      await draft.fill('3 J');
      await compare.press('Enter');
      await expect(panel.locator('.learning-example:visible')).toContainText('3 J');
      await panel.getByRole('button', {name: prefix ? 'Berikutnya' : 'Next'}).click();
      await expect(draft).toHaveValue('');
      await panel.getByRole('button', {name: prefix ? 'Sebelumnya' : 'Previous'}).click();
      await expect(draft).toHaveValue('3 J');
      await draft.fill('');
      await expect(panel.locator('.learning-example:visible')).toHaveCount(0);
      await explore.tap();
      await expect(slider).toHaveValue(setting);
      await expect(prediction).toHaveValue('v = 2 m/s');
      await expect(page.locator('.lab-panel')).toHaveCount(1);
      await expect(page.locator('.learning-content')).toBeHidden();
    });

    test('notebook keeps separate trials and drafts only for this visit', async ({page}) => {
      await page.goto(prefix + '/cognitive-science/digit-span/?autostart=1');
      const bar = page.locator('.learning-switch');
      await bar.getByText(labels[1]).tap();
      const notes = page.locator('.learning-notebook');
      const fields = notes.locator('textarea:visible');
      await expect(fields).toHaveCount(4);
      await fields.nth(1).fill('4');
      await fields.nth(2).fill('5');
      await notes.locator('select').selectOption('1');
      await expect(fields.nth(1)).toHaveValue('');
      await bar.getByText(labels[2]).tap();
      await page.locator('.learning-challenge textarea:visible').fill('7');
      await bar.getByText(labels[1]).tap();
      await notes.locator('select').selectOption('0');
      await expect(fields.nth(1)).toHaveValue('4');
      await expect(fields.nth(2)).toHaveValue('5');
      await bar.getByText(labels[2]).tap();
      await expect(page.locator('.learning-challenge textarea:visible')).toHaveValue('7');
      await page.reload();
      await bar.getByText(labels[1]).tap();
      await expect(fields.nth(1)).toHaveValue('');
    });
  });
}
test('embedded lessons remain stage only', async ({page}) => {
  await page.goto('/#/embed/physics/collisions-1d?autostart=1');
  await expect(page.locator('.sim-stage canvas').first()).toBeVisible();
  await expect(page.locator('.learning-modes')).toHaveCount(0);
});
