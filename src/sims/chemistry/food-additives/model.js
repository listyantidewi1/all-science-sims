// Typical amounts, rounded: sugar and salt in g, the others in mg for one pack. `items` is the ingredient list on the pack.
export const PRODUCTS = {
  noodles: { sugar: 2, salt: 4, items: ['flour', 'palmoil', 'salt', 'msg', 'tbhq', 'caramel'] },
  cola: { sugar: 35, caffeine: 35, items: ['co2', 'sugar', 'caramel', 'phosacid', 'natflav', 'caffeine'] },
  orange: { sugar: 27, benzoate: 40, items: ['water', 'sugar', 'citric', 'tartrazine', 'sunset', 'benzoate', 'artflav', 'ascorbic'] },
  crisps: { sugar: 1, salt: 1, items: ['potato', 'vegoil', 'salt', 'msg', 'paprika'] },
  jelly: { sugar: 20, items: ['sugar', 'glucose', 'gelatin', 'citric', 'carmine', 'blue', 'artflav'] },
  tea: { sugar: 30, caffeine: 20, items: ['water', 'sugar', 'tea', 'ascorbic', 'natflav'] },
  diet: { sugar: 0, caffeine: 35, aspartame: 180, benzoate: 50, items: ['co2', 'caramel', 'phosacid', 'aspartame', 'acek', 'benzoate', 'natflav', 'caffeine'] },
  yog: { sugar: 18, items: ['milk', 'sugar', 'strawb', 'pectin', 'carrag', 'beet', 'natflav'] },
  energy: { sugar: 27, caffeine: 80, items: ['co2', 'sugar', 'citric', 'artflav', 'caffeine', 'caramel'] },
};
// basic: part of the food itself. nature: an additive taken from a plant, an animal or a mineral. made: an additive produced in a factory, also when the same molecule occurs in nature.
export const KIND = {
  water: 'basic', co2: 'basic', sugar: 'basic', flour: 'basic', palmoil: 'basic', vegoil: 'basic', salt: 'basic', potato: 'basic', milk: 'basic', tea: 'basic', glucose: 'basic', gelatin: 'basic', strawb: 'basic',
  paprika: 'nature', carmine: 'nature', beet: 'nature', carrag: 'nature', pectin: 'nature', natflav: 'nature',
  citric: 'made', ascorbic: 'made', msg: 'made', tbhq: 'made', caramel: 'made', phosacid: 'made', tartrazine: 'made', sunset: 'made', blue: 'made', benzoate: 'made', artflav: 'made', aspartame: 'made', acek: 'made', caffeine: 'made',
};
export const GRAMS = ['sugar', 'salt'];
export function label({ product, row, sort, substance, packs }) {
  const p = PRODUCTS[product], item = p.items[Math.min(row, p.items.length) - 1], one = p[substance] ?? 0;
  return { p, item, kind: KIND[item], right: sort === 'none' ? null : sort === KIND[item], one, total: one * packs };
}
