/** Names, clues and places of the living things. x and y are parts of the picture; y is where the feet stand. */
export const KINDS = {
  rice: { name: { en: 'Rice', id: 'Padi' }, x: 0.27, y: 0.79, w: 114, color: '#c98a00',
    clue: { en: 'Rice needs no food from others. It makes its own food from sunlight, water and air.', id: 'Padi tidak memakan apa pun. Padi membuat makanannya sendiri dari sinar matahari, air, dan udara.' } },
  hopper: { name: { en: 'Grasshoppers', id: 'Belalang' }, x: 0.735, y: 0.765, w: 146, color: '#4c9a1d',
    clue: { en: 'Rice grasshoppers chew the leaves of the rice.', id: 'Belalang padi mengunyah daun padi.' } },
  rat: { name: { en: 'Rats', id: 'Tikus' }, x: 0.15, y: 0.49, w: 184, color: '#7a4b2a',
    clue: { en: 'Rice-field rats gnaw the stalks of the rice and eat the grains.', id: 'Tikus sawah menggerogoti batang padi dan memakan bulirnya.' } },
  frog: { name: { en: 'Frogs', id: 'Katak' }, x: 0.85, y: 0.49, w: 122, color: '#0f7f86',
    clue: { en: 'Frogs catch insects that move, here the grasshoppers.', id: 'Katak menangkap serangga yang bergerak, di sini belalang.' } },
  snake: { name: { en: 'Snakes', id: 'Ular' }, x: 0.5, y: 0.51, w: 136, color: '#6a3fb0',
    clue: { en: 'This snake is a spitting cobra. It swallows rats and frogs.', id: 'Ular ini kobra penyembur. Ia menelan tikus dan katak.' } },
  eagle: { name: { en: 'Eagles', id: 'Elang' }, x: 0.5, y: 0.175, w: 205, color: '#c4371c',
    clue: { en: 'This bird of prey is a Brahminy kite. It catches rats, frogs and snakes.', id: 'Burung pemangsa ini elang bondol. Ia menangkap tikus, katak, dan ular.' } },
  decomposer: { name: { en: 'Decomposers', id: 'Pengurai' }, x: 0.5, y: 0.935, w: 184, color: '#4a5560',
    clue: { en: 'Mushrooms, earthworms and bacteria live on what is dead. They turn it into nutrients, and plants need nutrients.', id: 'Jamur, cacing tanah, dan bakteri hidup dari sisa makhluk hidup. Mereka mengubahnya menjadi zat hara, dan tumbuhan membutuhkan zat hara.' } },
  remains: { name: { en: 'Dead remains', id: 'Sisa makhluk hidup' }, x: 0.835, y: 0.93, w: 146, color: '#8a6a2a',
    clue: { en: 'Straw, dead leaves, dead animals and droppings lie on the ground.', id: 'Jerami, daun mati, bangkai hewan, dan kotoran tergeletak di tanah.' } },
};
/** The order of the tab key and of the table: not the order of the food chain. */
export const ORDER = ['rat', 'eagle', 'rice', 'frog', 'decomposer', 'snake', 'hopper'];
/** Arrows from what is eaten to the eater. The last one carries nutrients and no energy. */
export const ARROWS = [['rice', 'hopper'], ['rice', 'rat'], ['hopper', 'frog'], ['rat', 'snake'], ['frog', 'snake'], ['rat', 'eagle'], ['frog', 'eagle'], ['snake', 'eagle'], ['remains', 'decomposer'], ['decomposer', 'rice']];
export const ENERGY = 10000;
