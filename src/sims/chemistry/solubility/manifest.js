export default {
  id: 'solubility',
  subject: 'chemistry',
  title: { en: 'Solubility & Saturation', id: 'Kelarutan & Kejenuhan' },
  description: {
    en: 'Stir crystals into water until no more will dissolve, then filter, dry and weigh what is left. Draw your own solubility curves for table salt, potassium nitrate and sugar, grow crystals by cooling, and name an unknown white substance.',
    id: 'Aduk kristal ke dalam air sampai tidak ada lagi yang larut, lalu saring, keringkan, dan timbang sisanya. Gambar sendiri kurva kelarutan garam dapur, kalium nitrat, dan gula, tumbuhkan kristal dengan pendinginan, dan kenali zat putih misterius.',
  },
  details: () => import('./details.js'),
  topics: ['solutions', 'saturation'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
