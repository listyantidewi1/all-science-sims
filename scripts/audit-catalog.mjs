// Combine a complete audit-phone.mjs run with the same checkout's curriculum and Learn data.
import { readFileSync } from 'node:fs';
import { SIMS } from '../src/catalog/index.js';

const scans = new Map();
for (const line of readFileSync(process.argv[2], 'utf8').trim().split('\n')) {
  const row = JSON.parse(line);
  const key = row.lang + '/' + row.path;
  if (scans.has(key)) throw new Error('Duplicate ' + key);
  scans.set(key, row);
}
if (scans.size !== 2 * SIMS.length) throw new Error('Expected a complete bilingual scan');

const sections = readFileSync(new URL('../docs/curriculum-map.md', import.meta.url), 'utf8')
  .split(/^## /m).slice(1);
const levels = [[1, 6], [7, 9], [10, 12], [13, 13]];
if (sections.length !== levels.length) throw new Error('Check curriculum map sections');

const rows = [];
for (const sim of SIMS) {
  const path = sim.subject + '/' + sim.id;
  const pages = ['en', 'id'].map(lang => scans.get(lang + '/' + path));
  if (pages.some(p => !p || p.error || p.errorBanner || !Array.isArray(p.labels))) {
    throw new Error('Missing or failed page for ' + path);
  }
  const { objectives, tryThis, learn } = (await sim.details()).default;
  const both = (field, min) => ['en', 'id'].every(lang => field?.[lang]?.length >= min);
  const [en, id] = pages;
  rows.push({
    path, grades: sim.grade.join(' '),
    mapMatches: levels.every(([lo, hi], i) => sim.grade.some(g => g >= lo && g <= hi)
      === sections[i].includes('/' + path + '/')),
    objectives: both(objectives, 1), threeTasks: both(tryThis, 3),
    twoMisconceptions: both(learn.misconceptions, 2),
    quiz: both(learn.quiz, 3), teacher: !!(learn.teacher?.en && learn.teacher?.id),
    lab: pages.every(p => p.lab), labMatches: pages.every(p => p.lab === !!sim.hasLab),
    overflow: pages.some(p => p.overflow > 1), closeControls: pages.some(p => p.close),
    emptyLabel: pages.some(p => p.labels.includes('')),
    canvasFlag: pages.some(p => p.unnamedCanvas),
    sameLabels: en.labels.length >= 2 && JSON.stringify(en.labels) === JSON.stringify(id.labels),
  });
}
console.log(Object.keys(rows[0]).join(','));
for (const row of rows) console.log(Object.values(row).join(','));
for (const k of Object.keys(rows[0]).slice(2)) {
  console.error(k, rows.filter(r => r[k]).length, '/', rows.length);
}
