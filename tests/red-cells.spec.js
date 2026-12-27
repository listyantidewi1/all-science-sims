import { test, expect } from '@playwright/test';
import { checkTransfusion, testAntisera } from '../src/sims/biology/blood-types/model.js';

// Independent expected donor lists for the simplified classroom rule only.
const accepted = {
  'O-': ['O-'], 'O+': ['O-', 'O+'],
  'A-': ['O-', 'A-'], 'A+': ['O-', 'O+', 'A-', 'A+'],
  'B-': ['O-', 'B-'], 'B+': ['O-', 'O+', 'B-', 'B+'],
  'AB-': ['O-', 'A-', 'B-', 'AB-'], 'AB+': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
};
test('all 64 ordered pairs match the ABO/D classroom table', () => {
  for (const [recipient, donors] of Object.entries(accepted)) {
    for (const donor of Object.keys(accepted)) {
      const row = checkTransfusion(donor, recipient);
      expect(row.compatible, donor + ' → ' + recipient).toBe(donors.includes(donor));
      expect(row.dMismatch).toBe(donor.endsWith('+') && recipient.endsWith('-'));
      expect(row.conflicts.includes('D')).toBe(row.dMismatch);
    }
  }
  expect(() => checkTransfusion('unknown', 'O+')).toThrow(RangeError);
});

test('all virtual markers and the three mystery patterns agree', () => {
  const expected = { 'O-':'000', 'O+':'001', 'A-':'100', 'A+':'101', 'B-':'010', 'B+':'011',
    'AB-':'110', 'AB+':'111', M1:'011', M2:'000', M3:'111' };
  for (const [sample, pattern] of Object.entries(expected)) {
    const card = testAntisera(sample);
    expect([card.clumpA, card.clumpB, card.clumpD].map(Number).join('')).toBe(pattern);
  }
  expect(testAntisera('AB+').antibodies).toEqual([]);
});

for (const id of [false, true]) {
  test('D mismatch is not shown as observed clumping ' + (id ? 'ID' : 'EN'), async ({ page }) => {
    await page.setViewportSize({width:360,height:740});
    await page.goto((id ? '/id' : '') + '/biology/blood-types/?autostart=1');
    const selects = page.locator('.sim-controls select:visible');
    await selects.first().selectOption('transfusion');
    await selects.nth(1).selectOption('O+');
    await selects.nth(2).selectOption('O-');
    const read = page.locator('.sim-readout');
    await expect(read).toContainText(id ? 'dapat memicu' : 'may lead');
    await expect(page.locator('.sim-stage canvas')).toHaveAttribute('aria-label', /anti-D/);
    await page.locator('.lab-record').click();
    await expect(page.locator('.lab-panel tbody')).toContainText(id ? 'Tidak cocok · D' : 'Mismatch · D');
    await selects.nth(1).selectOption('O-');
    await expect(read).toContainText(id ? 'Cocok dalam model' : 'match in model');
    await expect(read).not.toContainText('anti-D');
  });
}
