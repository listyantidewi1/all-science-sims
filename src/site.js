/**
 * Public address of the site, without a trailing slash. Used for canonical links, language alternates, link previews and
 * the sitemap, which all need absolute URLs. Set VITE_SITE_URL at build time to publish the site somewhere else.
 */
export const SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://all-science-sims.vercel.app').replace(/\/+$/, '');
