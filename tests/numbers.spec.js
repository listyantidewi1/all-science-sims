import { test, expect } from '@playwright/test';
import { SIMS } from '../src/catalog/index.js';
import { trackErrors } from './helpers.js';
import { fastClock } from './fast-clock.js';

// Moves every slider of every sim to both ends, one at a time and all together,
// lets seconds of model time pass and presses Record. No text on the page or the
// canvas may then say NaN, Infinity or undefined, and nothing may throw. Frames
// are 50 ms long, as on a slow phone, which also shows up unstable models.
test.describe.configure({ timeout: 90_000 });

for (const sim of SIMS) {
  test(`${sim.subject}/${sim.id} shows real numbers at every slider's ends`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.addInitScript(fastClock);
    await page.goto(`/${sim.subject}/${sim.id}/`);
    await page.locator('.sim-start__btn').click();
    // Poll by time: the default polls on animation frames, which the fast clock holds back.
    await page.waitForFunction(() => document.querySelector('.sim-stage canvas, .sim-stage svg, .sim-stage .sim-controls'), null, { polling: 50 });

    const wrong = await page.evaluate(() => {
      const stage = document.querySelector('.sim-stage');
      const sliders = () => [...stage.querySelectorAll('input[type=range]')];
      const count = sliders().length;
      const found = [];
      const set = (i, value) => {
        const el = sliders()[i]; // looked up each time: some sims rebuild their controls
        if (!el) return;
        el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };
      const check = (where, seconds = 3) => {
        window.fastClock.advance(seconds);
        stage.querySelector('.lab-buttons .btn--primary')?.click();
        const texts = [...window.fastClock.drawn, ...[...stage.querySelectorAll('*')].filter((el) => !el.children.length).map((el) => el.textContent)];
        for (const text of texts) if (/\b(NaN|Infinity|undefined)\b/.test(text)) found.push(`${where}: ${text.trim()}`);
        window.fastClock.drawn.clear();
      };

      check('at the start');
      for (let i = 0; i < count; i++) {
        const name = sliders()[i]?.getAttribute('aria-label') || `slider ${i + 1}`;
        const before = sliders()[i]?.value;
        for (const end of ['min', 'max']) {
          set(i, sliders()[i]?.[end]);
          check(`${name} at its ${end}`);
        }
        set(i, before);
      }
      for (const end of ['min', 'max']) {
        for (let i = 0; i < count; i++) set(i, sliders()[i]?.[end]);
        check(`every slider at its ${end}`);
      }
      return found;
    });

    expect(wrong).toEqual([]);
    // The lab panel reports a source() that asks for a trial first via console.error, by design.
    expect(errors.filter((e) => !e.includes('Lab source() threw'))).toEqual([]);
  });
}
