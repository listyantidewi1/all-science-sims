import { t } from '../i18n/index.js';
import { href } from '../lib/routes.js';

export function renderNotFound(main, route) {
  const wrap = document.createElement('section');
  wrap.style.cssText = 'padding:48px 0;text-align:center;color:var(--color-muted)';
  wrap.innerHTML = `
    <h1>${route.parts.length === 2 ? t('sim.notFound') : t('page.notFound')}</h1>
    <p><a href="${href()}">${t('page.backHome')}</a></p>
  `;
  main.appendChild(wrap);
}
