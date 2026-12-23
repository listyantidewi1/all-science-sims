import { t } from '../i18n/index.js';
import { onRouteChange } from '../lib/routes.js';

const MAX = 8; // times the size that fits the window

/**
 * Pictures in the Learn section open large, with zoom. One listener on the
 * document serves them all, because the first page's pictures come from its HTML
 * and are never built by a component.
 */
export function initZoom() {
  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target.closest('.learn__zoom, .learn__figure svg') : null;
    const figure = target?.closest('.learn__figure');
    if (figure) openZoom(figure);
  });
}

export function openZoom(figure) {
  const source = figure.querySelector('svg');
  if (!source || document.querySelector('.zoom')) return;
  const svg = source.cloneNode(true);
  const box = svg.viewBox.baseVal;
  // Words that run past the edge of the drawing belong to it.
  const all = source.getBBox();
  const left = Math.min(box.x, all.x), top = Math.min(box.y, all.y);
  const right = Math.max(box.x + box.width, all.x + all.width), bottom = Math.max(box.y + box.height, all.y + all.height);
  if (box.width) svg.setAttribute('viewBox', `${left} ${top} ${right - left} ${bottom - top}`);
  const ratio = box && box.width && box.height ? box.width / box.height : 1.5;

  const dialog = document.createElement('dialog');
  dialog.className = 'zoom';
  dialog.setAttribute('aria-label', t('zoom.title'));
  dialog.innerHTML = `
    <div class="zoom__bar">
      <button type="button" class="btn" data-act="out" aria-label="${t('zoom.out')}" title="${t('zoom.out')}">−</button>
      <button type="button" class="btn" data-act="fit">${t('zoom.fit')}</button>
      <button type="button" class="btn" data-act="in" aria-label="${t('zoom.in')}" title="${t('zoom.in')}">+</button>
      <output class="zoom__level" aria-live="polite"></output>
      <button type="button" class="btn zoom__close" data-act="close">${t('zoom.close')}</button>
    </div>
    <div class="zoom__stage" tabindex="0" role="group" aria-label="${t('zoom.hint')}"><div class="zoom__sheet"></div></div>
    <p class="zoom__caption"></p>
    <p class="zoom__hint">${t('zoom.hint')}</p>
  `;
  const stage = dialog.querySelector('.zoom__stage');
  const sheet = dialog.querySelector('.zoom__sheet');
  const level = dialog.querySelector('.zoom__level');
  const caption = figure.querySelector('figcaption')?.textContent ?? '';
  dialog.querySelector('.zoom__caption').textContent = caption;
  sheet.appendChild(svg);
  document.body.appendChild(dialog);

  // The picture is resized rather than stretched, so lines and letters stay sharp.
  // Moving around is ordinary scrolling, which also gives arrow keys and scrollbars.
  let scale = 1;
  const apply = () => {
    const fit = Math.max(120, Math.min(stage.clientWidth, stage.clientHeight * ratio));
    svg.style.width = `${fit * scale}px`;
    svg.style.height = `${(fit * scale) / ratio}px`;
    level.textContent = `${Math.round(scale * 100)}%`;
    dialog.querySelector('[data-act="out"]').disabled = scale <= 1;
    dialog.querySelector('[data-act="in"]').disabled = scale >= MAX;
    // A button that switches off loses the focus, and the keys would then go to the page behind the window.
    if (document.activeElement?.disabled) stage.focus({ preventScroll: true });
    stage.classList.toggle('is-zoomed', scale > 1);
  };
  /** Zoom while the point under (clientX, clientY) stays where it is. */
  const zoomTo = (next, clientX, clientY) => {
    const to = Math.min(MAX, Math.max(1, next));
    const rect = stage.getBoundingClientRect();
    const px = clientX ?? rect.left + rect.width / 2;
    const py = clientY ?? rect.top + rect.height / 2;
    const before = svg.getBoundingClientRect();
    const fx = (px - before.left) / before.width;
    const fy = (py - before.top) / before.height;
    scale = to;
    apply();
    const after = svg.getBoundingClientRect();
    stage.scrollLeft += after.left + fx * after.width - px;
    stage.scrollTop += after.top + fy * after.height - py;
  };
  const actions = {
    in: () => zoomTo(scale * 1.5),
    out: () => zoomTo(scale / 1.5),
    fit: () => zoomTo(1),
    close: () => dialog.close(),
  };

  dialog.addEventListener('click', (e) => {
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (e.target === dialog && !inside) dialog.close(); // the dark area around the window
    actions[e.target.closest?.('[data-act]')?.dataset.act]?.();
  });
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const lines = e.deltaMode === 1 ? 16 : 1;
    zoomTo(scale * Math.exp(-e.deltaY * lines * 0.002), e.clientX, e.clientY);
  }, { passive: false });
  stage.addEventListener('dblclick', (e) => zoomTo(scale > 1 ? 1 : 2.5, e.clientX, e.clientY));

  // One pointer drags the picture, two pinch it.
  const pointers = new Map();
  const middle = () => {
    const [a, b] = [...pointers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
  };
  stage.addEventListener('pointerdown', (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { stage.setPointerCapture(e.pointerId); } catch {}
  });
  stage.addEventListener('pointermove', (e) => {
    const from = pointers.get(e.pointerId);
    if (!from) return;
    const was = pointers.size === 2 ? middle() : null;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (was) {
      const now = middle();
      stage.scrollLeft -= now.x - was.x;
      stage.scrollTop -= now.y - was.y;
      zoomTo((scale * now.d) / was.d, now.x, now.y);
    } else if (pointers.size === 1) {
      stage.scrollLeft -= e.clientX - from.x;
      stage.scrollTop -= e.clientY - from.y;
    }
  });
  for (const type of ['pointerup', 'pointercancel']) {
    stage.addEventListener(type, (e) => pointers.delete(e.pointerId));
  }

  dialog.addEventListener('keydown', (e) => {
    e.stopPropagation(); // the simulation behind the window also listens to keys
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const act = { '+': 'in', '=': 'in', '-': 'out', _: 'out', 0: 'fit' }[e.key];
    if (act) { e.preventDefault(); actions[act](); }
  });

  const resize = new ResizeObserver(() => apply());
  resize.observe(stage);
  const offRoute = onRouteChange(() => dialog.close());
  dialog.addEventListener('close', () => {
    resize.disconnect();
    offRoute();
    dialog.remove();
    // Closing returns the focus to what was focused before, which is the page body after a click on the picture itself.
    figure.querySelector('.learn__zoom')?.focus({ preventScroll: true });
  });

  dialog.showModal();
  apply();
}
