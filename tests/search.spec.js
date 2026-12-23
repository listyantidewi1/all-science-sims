import { test, expect } from '@playwright/test';
import { SIMS, findSim } from '../src/catalog/index.js';
import { KEYWORDS } from '../src/catalog/keywords.js';
import { searchSims } from '../src/lib/search.js';
import { trackErrors } from './helpers.js';

const top = (query, n) => searchSims(SIMS, query).hits.slice(0, n).map((s) => s.id);

test('every sim named in the search terms exists', () => {
  expect(Object.keys(KEYWORDS).filter((key) => !findSim(...key.split('/')))).toEqual([]);
});

// Words from textbooks, in both languages, and the sim a teacher expects among the first three.
for (const [query, id] of [
  ['rantai makanan', 'food-web'], ['hukum newton', 'newtons-second-law'], ['Hukum Newton 2', 'newtons-second-law'],
  ['pesawat sederhana', 'lever-classes'], ['ikatan kimia', 'chemical-bonding'], ['bubble sort', 'sorting-visualizer'],
  ['pemanasan global', 'greenhouse'], ['gradien', 'slope-intercept'], ['cepat rambat bunyi', 'sound-through-materials'],
  ['sistem pencernaan', 'digestive-system'], ['spldv', 'system-of-equations'], ['rabun jauh', 'eye-and-glasses'],
  ['food chain', 'food-web'], ['simple machine', 'lever-classes'], ['newton\'s laws', 'newtons-second-law'],
  ['CO₂', 'methane-vs-co2'], ['ph', 'ph-indicator'], ['ai', 'teachable-classifier'], ['pendulum', 'pendulum'],
  ['cara kerja magnet', 'magnets'], ['frekuensi gelombang', 'wave-anatomy'], ['mitosis', 'mitosis'],
  ['election', 'voting-methods'], ['awan', 'weather-station'], ['bola', 'solids-volume'], ['pergantian musim', 'seasons'],
]) {
  test(`search "${query}" finds ${id}`, () => { expect(top(query, 3)).toContain(id); });
}

test('words may come in any order, and nonsense finds nothing', () => {
  expect(top('law second newtons', 1)).toEqual(['newtons-second-law']);
  expect(searchSims(SIMS, 'qwertyuiop').hits).toEqual([]);
  expect(searchSims(SIMS, '  ').hits).toEqual([]);
});

test('the home page and a subject page list the matches, and say when they are only near', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/id/');
  const box = page.locator('input[type=search]').first();
  await box.fill('rantai makanan');
  await expect(page.locator('a.sim-card').first()).toHaveAttribute('href', /biology\/food-web/);
  await box.fill('rantai makanan zzzz');
  await expect(page.getByText('Tidak ada simulasi dalam daftar ini yang cocok dengan semua kata')).toBeVisible();
  await page.goto('/physics/');
  await page.locator('input[type=search]').first().fill('hukum ohm');
  await expect(page.locator('a.sim-card').first()).toHaveAttribute('href', /physics\/(simple-circuit|circuits)/);
  expect(errors).toEqual([]);
});
