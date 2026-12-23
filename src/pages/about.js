import { t } from '../i18n/index.js';
import { siteRoot } from '../lib/routes.js';

export function renderAbout(main) {
  const wrap = document.createElement('section');
  wrap.style.maxWidth = '60ch';
  wrap.style.margin = '0 auto';
  wrap.style.padding = 'var(--space-7) 0';
  wrap.innerHTML = `
    <h1>${t('about.title')}</h1>
    <p>${t('about.body')}</p>
    <h2>${t('about.privacyTitle')}</h2>
    <p>${t('about.privacy')}</p>
    <p><small>${t('about.notices', { root: siteRoot() })}</small></p>
  `;
  main.appendChild(wrap);
}
