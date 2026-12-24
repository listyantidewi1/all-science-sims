/**
 * Runs in the page before its scripts. Animation frames only happen when a test
 * calls `advance(seconds)`, 50 ms of model time each, so seconds of simulation
 * take milliseconds. Everything drawn as canvas text, and the lines of numbers under the
 * picture (`cv.readout`), is kept in `drawn`.
 */
export function fastClock() {
  let now = 1000;
  let queue = new Map();
  let id = 0;
  window.requestAnimationFrame = (fn) => { queue.set(++id, fn); return id; };
  window.cancelAnimationFrame = (n) => queue.delete(n);
  performance.now = () => now;
  const drawn = new Set();
  const proto = CanvasRenderingContext2D.prototype;
  for (const name of ['fillText', 'strokeText']) {
    const original = proto[name];
    proto[name] = function (text, ...rest) { drawn.add(String(text)); return original.call(this, text, ...rest); };
  }
  window.fastClock = {
    drawn,
    async advance(seconds) {
      for (let i = 0; i < Math.round(seconds * 20); i++) {
        now += 50;
        const frame = queue;
        queue = new Map();
        for (const fn of frame.values()) fn(now);
        await null; // the lines under the picture are written right after the frame
        for (const el of document.querySelectorAll('.sim-readout span')) if (el.textContent) drawn.add(el.textContent);
      }
    },
  };
}
