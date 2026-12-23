import { defineConfig } from 'vite';
import { readFileSync, readdirSync } from 'node:fs';
import { prerender } from './scripts/prerender.mjs';

// Ship the third-party notices (and the license texts they point to) with every build, next to index.html.
function thirdPartyNotices() {
  return {
    name: 'third-party-notices',
    apply: 'build',
    generateBundle() {
      // .txt so browsers show it instead of downloading it
      this.emitFile({ type: 'asset', fileName: 'THIRD-PARTY-NOTICES.txt', source: readFileSync('THIRD-PARTY-NOTICES.md') });
      for (const f of readdirSync('licenses')) this.emitFile({ type: 'asset', fileName: `licenses/${f}`, source: readFileSync(`licenses/${f}`) });
    },
  };
}

// Settings of the page-view counter, or null. Only the public site counts visits: the production deployment of the
// owner's Vercel project, not of a fork. Vercel passes the script address in
// VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG. See src/lib/analytics.js.
function analyticsConfig() {
  if (process.env.VERCEL_ENV !== 'production' || process.env.VERCEL_GIT_REPO_OWNER !== 'listyantidewi1') return null;
  try { return JSON.parse(process.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG).analytics ?? {}; } catch { return {}; }
}

export default defineConfig({
  base: './',
  plugins: [thirdPartyNotices(), prerender()],
  define: { __VERCEL_ANALYTICS__: JSON.stringify(analyticsConfig()) },
  build: {
    target: 'es2020',
    sourcemap: false,
    // The shared Python interpreter chunk (src/lib/minipy + codepanel, loaded only by the programming sims) is ~620 kB
    // minified / ~180 kB gzipped; everything else stays well under 500 kB.
    chunkSizeWarningLimit: 700,
  },
  server: {
    port: 5173,
    open: !process.env.DOCKER,
  },
});
