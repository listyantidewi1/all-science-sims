/**
 * Page-view counter: Vercel Web Analytics. It is built into the public site only (see vite.config.js); a fork, preview,
 * Docker, self-hosted or local copy counts nothing and never requests the script.
 *
 * What is sent: the page address without control values, the referring page, and what every request already carries
 * (browser, operating system, device type, approximate location). Vercel tells visitors apart by a hash of the request,
 * kept for at most 24 hours. No cookies, nothing about what a visitor does inside a sim. Browsers
 * that ask not to be tracked (Do Not Track, Global Privacy Control) are not counted at all.
 */
/* global __VERCEL_ANALYTICS__ */
const CONFIG = typeof __VERCEL_ANALYTICS__ === 'undefined' ? null : __VERCEL_ANALYTICS__;

// Vercel gives the addresses without the slash in front.
const absolute = (address) => (/^(https?:\/)?\//.test(address) ? address : `/${address}`);

// Not `if (window.va)`: a page with an element whose id is "va" has that too.
let counting = false;

export function initAnalytics() {
  if (!CONFIG || counting) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  counting = true;
  window.va = (...args) => { (window.vaq ??= []).push(args); };
  // Send the page only, without control values. Views counted before the script has loaded arrive here late, so the
  // address has to come from the event and not from the page now on screen.
  window.va('beforeSend', (event) => {
    const url = new URL(event.url, location.origin);
    return { ...event, url: url.origin + url.pathname };
  });
  const script = document.createElement('script');
  script.defer = true;
  script.src = absolute(CONFIG.scriptSrc || '_vercel/insights/script.js');
  script.dataset.disableAutoTrack = '1'; // address clean-ups with replaceState are not visits; countPage() reports those
  for (const key of ['viewEndpoint', 'eventEndpoint', 'sessionEndpoint']) if (CONFIG[key]) script.dataset[key] = absolute(CONFIG[key]);
  document.head.appendChild(script);
}

/** Count one view of `path` (site-relative, e.g. `id/physics/pendulum/`). */
export function countPage(path, route) {
  if (!counting) return;
  window.va('pageview', { path: `/${path}`, route });
}
