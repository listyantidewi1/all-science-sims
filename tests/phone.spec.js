import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

// On a phone a wide picture becomes nearly square, and its letters stay readable (src/lib/canvas.js).
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });

const start = async (page, path) => {
  // Note every text the sim draws, with its size and place on the screen.
  await page.addInitScript(() => {
    window.drawn = [];
    const all = CanvasRenderingContext2D.prototype, fill = all.fillText;
    all.fillText = function (text, x, y, ...max) {
      const m = this.getTransform();
      if (m.b || m.c) return fill.call(this, text, x, y, ...max); // turned text
      const t = this.measureText(text), k = this.canvas.width / this.canvas.clientWidth, w = max.length ? Math.min(max[0], t.width) / t.width : 1;
      window.drawn.push({ text, px: (parseFloat(this.font.match(/([\d.]+)px/)[1]) * m.a) / k, left: ((x - t.actualBoundingBoxLeft * w) * m.a + m.e) / k, right: ((x + t.actualBoundingBoxRight * w) * m.a + m.e) / k });
      return fill.call(this, text, x, y, ...max);
    };
  });
  await page.goto(path);
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.sim-stage canvas').first()).toBeVisible();
  await page.waitForTimeout(400);
};

for (const path of ['/climate/solar-panel/', '/climate/carbon-footprint/', '/engineering/pid-controller/', '/id/biology/reflex-arc/']) {
  test(`letters can be read on a phone: ${path}`, async ({ page }) => {
    const errors = trackErrors(page);
    await start(page, path);
    const box = await page.locator('.sim-stage canvas').first().boundingBox();
    expect(box.width).toBeGreaterThan(350); // the picture takes the whole width of the phone
    expect(box.height).toBeGreaterThan(330);
    const texts = await page.evaluate(() => window.drawn);
    expect(texts.length).toBeGreaterThan(3);
    expect(texts.filter((t) => t.px < 9.9).map((t) => t.text)).toEqual([]);
    expect(texts.filter((t) => t.left < -1 || t.right > box.width + 1).map((t) => t.text)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('handles lie under the finger, and a finger that lands just beside one still takes it', async ({ page }) => {
  await start(page, '/mathematics/circle-theorems/');
  const handle = page.locator('.handle-a11y__btn').first();
  await expect(handle).toBeAttached();
  const place = () => handle.evaluate((b) => { const r = b.getBoundingClientRect(), c = document.querySelector('.sim-stage canvas').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, in: r.left > c.left - 20 && r.right < c.right + 20 && r.top > c.top - 20 && r.bottom < c.bottom + 20 }; });
  const from = await place();
  expect(from.in).toBe(true);
  await page.locator('.sim-stage canvas').first().evaluate((canvas, p) => {
    const send = (type, x, y) => canvas.dispatchEvent(new PointerEvent(type, { pointerId: 9, isPrimary: true, pointerType: 'touch', clientX: x, clientY: y, bubbles: true }));
    send('pointerdown', p.x + 14, p.y + 8);
    send('pointermove', p.x + 40, p.y + 60);
    send('pointerup', p.x + 40, p.y + 60);
  }, from);
  await expect.poll(async () => { const to = await place(); return Math.hypot(to.x - from.x, to.y - from.y); }).toBeGreaterThan(8);
});

/** Swipes with a real finger, so that the browser itself decides whether the page scrolls. */
async function finger(page) {
  const phone = await page.context().newCDPSession(page);
  const touch = (type, ...points) => phone.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  return async (x, y, dx, dy) => {
    await touch('touchStart', { x, y });
    for (let i = 1; i <= 8; i++) { await touch('touchMove', { x: x + (dx * i) / 8, y: y + (dy * i) / 8 }); await page.waitForTimeout(16); }
    await touch('touchEnd');
    await page.waitForTimeout(250);
  };
}
const handlePlace = (page) => page.locator('.handle-a11y__btn').first().evaluate((b) => { const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, scrolled: window.scrollY }; });

test('a finger on a handle drags it, a finger beside it scrolls the page', async ({ page }) => {
  await start(page, '/mathematics/circle-theorems/');
  const swipe = await finger(page), from = await handlePlace(page);
  await swipe(from.x, from.y, 30, -70);
  const to = await handlePlace(page);
  expect(to.scrolled).toBe(from.scrolled);
  expect(Math.hypot(to.x - from.x, to.y - from.y)).toBeGreaterThan(8);
  const box = await page.locator('.sim-stage canvas').first().boundingBox();
  await swipe(box.x + 12, box.y + box.height - 12, 0, -120); // a corner without a handle
  expect((await handlePlace(page)).scrolled).toBeGreaterThan(from.scrolled + 60);
});

test('on a graph that follows left and right, a finger that moves up scrolls the page', async ({ page }) => {
  await start(page, '/chemistry/titration/');
  const swipe = await finger(page), from = await handlePlace(page);
  await swipe(from.x, from.y, 70, 3);
  const to = await handlePlace(page);
  expect(to.x - from.x).toBeGreaterThan(40);
  expect(to.scrolled).toBe(from.scrolled);
  await swipe(to.x, to.y, 2, -150);
  expect((await handlePlace(page)).scrolled).toBeGreaterThan(from.scrolled + 60);
});

test('a phone held sideways, a tablet and an embed get the wide picture again', async ({ page }) => {
  await start(page, '/climate/solar-panel/');
  const canvas = page.locator('.sim-stage canvas').first();
  await page.setViewportSize({ width: 740, height: 360 });
  await expect.poll(async () => { const b = await canvas.boundingBox(); return Math.round((b.width / b.height) * 100); }).toBe(178);
});
