// Draws a real volcano (picture and side view with two posts) and the comparison of all six at one scale.
import { getLocale, num, tr } from '../../../i18n/index.js';
import { PLACES, PICTURE_SHAPE, heightAt, inPicture, measure } from './places.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
export const POSTS = [{ letter: 'A', color: '#1d4ed8' }, { letter: 'B', color: '#b91c1c' }];
const UP = '#ea580c', ALONG = '#0f766e';
export const GRIP = 14;

export function relief(redraw) {
  const pictures = {};
  function picture(p) {
    if (!pictures[p.id]) {
      const img = new Image(), pic = { img, ready: false, failed: false };
      pictures[p.id] = pic;
      img.onload = () => { pic.ready = true; redraw(); };
      img.onerror = () => { pic.failed = true; redraw(); };
      img.src = p.picture;
    }
    return pictures[p.id];
  }

  /** Where the side view lies: one scale for heights and widths. */
  function strip(p, W, H) {
    const top = W / PICTURE_SHAPE, ground = H - 58, scale = W / (p.to - p.from);
    return { W, top, ground, scale, x: (s) => (s - p.from) * scale, y: (z) => ground - (z - p.low) * scale, s: (x) => p.from + x / scale };
  }
  const gripAt = (v, s) => ({ x: Math.max(GRIP + 1, Math.min(v.W - GRIP - 1, v.x(s))), y: v.ground + 22 });

  function text(ctx, words, x, y, size, color, { align = 'left', weight = 600, most } = {}) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.fillText(words, x, y, most);
    ctx.textAlign = 'left';
  }
  function plate(ctx, words, x, y, size, { align = 'left', color = '#ffffff', back = 'rgba(15,23,42,0.72)' } = {}) {
    ctx.font = `700 ${size}px ${FONT}`;
    const w = ctx.measureText(words).width + 12, left = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    ctx.fillStyle = back;
    ctx.beginPath();
    ctx.roundRect(left, y - size - 2, w, size + 9, 5);
    ctx.fill();
    text(ctx, words, left + 6, y + 1, size, color, { weight: 700 });
  }

  /** The ground of a side view, from the left end to the right end. */
  function ground(ctx, p, x, y, base) {
    const step = Math.max(1, Math.round(p.z.length / 241));
    const line = () => { for (let i = 0; i < p.z.length; i += step) { const s = p.from + ((p.to - p.from) * i) / (p.z.length - 1); if (i) ctx.lineTo(x(s), y(p.z[i])); else ctx.moveTo(x(s), y(p.z[i])); } };
    ctx.beginPath();
    line();
    ctx.lineTo(x(p.to), base);
    ctx.lineTo(x(p.from), base);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, y(p.top), 0, Math.max(y(p.low), y(p.top) + 1));
    g.addColorStop(0, '#8a7562');
    g.addColorStop(1, '#66793f');
    ctx.fillStyle = g;
    ctx.fill();
    if (p.sea) { // the sea beside the island
      ctx.fillStyle = '#2f6f9f';
      const n = p.z.length - 1, at = (i) => x(p.from + ((p.to - p.from) * i) / n);
      for (let i = 0; i < n; i++) if (p.z[i] === 0 && p.z[i + 1] === 0) ctx.fillRect(at(i) - 0.3, y(0), at(i + 1) - at(i) + 0.6, base - y(0));
    }
    ctx.beginPath();
    line();
    ctx.lineWidth = 1.6;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#33291f';
    ctx.stroke();
    if (p.lake) {
      ctx.strokeStyle = '#1d6fb8';
      ctx.lineWidth = 3;
      const n = p.z.length - 1, at = (i) => x(p.from + ((p.to - p.from) * i) / n);
      const wet = (i) => i <= n && p.z[i] < p.lake + 25 && Math.abs(at(i) - x(0)) < Math.abs(x(p.from) - x(0)) * 0.7;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        if (!wet(i)) continue;
        let end = i;
        while (wet(end + 1)) end += 1;
        if (end - i > 2) { ctx.moveTo(at(i), y(p.lake)); ctx.lineTo(at(end), y(p.lake)); } // shorter ones are only low ground on the shore
        i = end;
      }
      ctx.stroke();
    }
  }

  function drawPlace(ctx, W, H, p, posts) {
    const v = strip(p, W, H), pic = picture(p), small = W < 600, size = small ? 12 : 14;
    // the picture from above
    if (pic.ready) ctx.drawImage(pic.img, 0, 0, W, v.top);
    else {
      const g = ctx.createLinearGradient(0, 0, 0, v.top);
      g.addColorStop(0, '#7fb0dd');
      g.addColorStop(1, '#5f7d4a');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, v.top);
      text(ctx, pic.failed ? T('The picture did not load. The side view below works.', 'Gambar gagal dimuat. Tampak samping di bawah tetap bisa dipakai.') : T('Loading the picture…', 'Memuat gambar…'), W / 2, v.top * 0.55, 13, '#0f172a', { align: 'center', most: W - 16 });
    }
    if (pic.ready) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, v.top);
      ctx.clip();
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.6;
      for (const [c, shift] of [['rgba(15,23,42,0.55)', 1], ['rgba(255,255,255,0.95)', 0]]) {
        ctx.strokeStyle = c;
        ctx.beginPath();
        p.at.forEach(([a, b], i) => { if (i) ctx.lineTo(a * W + shift, b * v.top + shift); else ctx.moveTo(a * W + shift, b * v.top + shift); });
        ctx.stroke();
      }
      ctx.setLineDash([]);
      posts.forEach((s, i) => {
        const [a, b] = inPicture(p, s), x = Math.max(9, Math.min(W - 9, a * W)), y = b * v.top;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = POSTS[i].color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
        plate(ctx, POSTS[i].letter, Math.max(13, Math.min(W - 13, x)), y - 12, 12, { align: 'center', back: POSTS[i].color });
      });
      ctx.restore();
    }
    plate(ctx, `${p.name}, ${tr(p.where)}`, 8, size + 12, size);

    // the side view
    const sky = ctx.createLinearGradient(0, v.top, 0, v.ground);
    sky.addColorStop(0, '#cfe4f5');
    sky.addColorStop(1, '#f3f8fc');
    ctx.fillStyle = sky;
    ctx.fillRect(0, v.top, W, H - v.top);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, v.top, W, 2);
    text(ctx, T('Seen from the side, true to scale', 'Dilihat dari samping, sesuai skala'), 8, v.top + 18, small ? 11 : 13, '#334155');
    const half = (p.low + p.top) / 2;
    ground(ctx, p, v.x, v.y, H);
    if (!p.lake) {
      ctx.setLineDash([6, 5]);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#7c3aed';
      ctx.beginPath();
      ctx.moveTo(0, v.y(half));
      ctx.lineTo(W, v.y(half));
      ctx.stroke();
      ctx.setLineDash([]);
      text(ctx, T('halfway up', 'separuh tinggi'), W - 8, v.y(half) - 5, small ? 11 : 12, '#6d28d9', { align: 'right' });
    }
    // rise and distance between the posts
    const [a, b] = posts, za = heightAt(p, a), zb = heightAt(p, b), low = za <= zb ? a : b, high = za <= zb ? b : a;
    const yLow = v.y(heightAt(p, low)), yHigh = v.y(heightAt(p, high));
    for (const [c, x0, y0, x1, y1] of [[ALONG, v.x(low), yLow, v.x(high), yLow], [UP, v.x(high), yLow, v.x(high), yHigh]]) {
      for (const [w, col] of [[5, 'rgba(255,255,255,0.8)'], [2.6, c]]) {
        ctx.lineWidth = w;
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
    }
    posts.forEach((s, i) => {
      const g = gripAt(v, s), y = v.y(heightAt(p, s)), x = v.x(s);
      ctx.strokeStyle = POSTS[i].color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(g.x, g.y - GRIP);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = POSTS[i].color;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(g.x, g.y, GRIP, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.stroke();
      text(ctx, POSTS[i].letter, g.x, g.y + 5, 15, '#ffffff', { align: 'center', weight: 800 });
    });
    bar(ctx, 10, H - 7, p.bar, v.scale, small ? 11 : 12, '#ffffff');
  }

  function bar(ctx, x, y, metres, scale, size, color) {
    const w = metres * scale;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y - 6);
    ctx.stroke();
    text(ctx, metres >= 1000 ? `${num(metres / 1000)} km` : `${num(metres)} m`, x + w + 6, y + 1, size, color, { weight: 700 });
  }

  function drawAll(ctx, W, H) {
    const small = W < 600, sky = ctx.createLinearGradient(0, 0, 0, H), pad = 10, scale = (W - 2 * pad) / 93000, foot = 26, row = (H - foot) / PLACES.length, size = small ? 11 : 14;
    sky.addColorStop(0, '#cfe4f5');
    sky.addColorStop(1, '#f3f8fc');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    PLACES.forEach((p, i) => {
      const base = row * (i + 1) - 6, w = (p.to - p.from) * scale;
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(pad, base, W - 2 * pad, 1);
      ground(ctx, p, (s) => pad + (s - p.from) * scale, (z) => base - (z - p.low) * scale, base + 1);
      const wide = w > W * 0.5, name = p.name, rise = Math.round((p.top - (p.lake || p.low)) / 10) * 10;
      const how = p.lake ? T(`rim ${num(rise)}\u00a0m above the lake`, `tepinya ${num(rise)}\u00a0m di atas danau`) : T(`rises ${num(rise)}\u00a0m`, `menjulang ${num(rise)}\u00a0m`);
      const x = wide ? pad : pad + Math.max(w, 6) + 12, y = wide ? base - (p.top - p.low) * scale - 9 : base - 8; // the name stands close to its own mountain
      text(ctx, name, x, y, size, '#0f172a', { weight: 700 });
      const after = ctx.measureText(name).width + 8;
      text(ctx, how, x + after, y, size - (small ? 0 : 1), '#475569', { weight: 500, most: W - x - after - 6 });
    });
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, H - foot + 2, W, foot);
    bar(ctx, pad, H - 7, 10000, scale, small ? 11 : 13, '#ffffff');
    text(ctx, T('one scale for all six', 'satu skala untuk keenamnya'), W - pad, H - 7, small ? 11 : 13, '#ffffff', { align: 'right' });
  }

  return { strip, gripAt, drawPlace, drawAll, load: picture, measure };
}
