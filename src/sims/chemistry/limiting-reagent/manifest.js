export default {
  id: 'limiting-reagent',
  subject: 'chemistry',
  title: { en: 'Limiting Reagent', id: 'Pereaksi Pembatas' },
  description: {
    en: 'Mix two reactants, watch the particles react until something runs out, and record what is left. Find the rule for what stops a reaction, weigh the product you can collect, and work out the recipe of an unknown reaction.',
    id: 'Campurkan dua pereaksi, amati partikelnya bereaksi sampai ada yang habis, dan catat yang tersisa. Temukan aturan tentang apa yang menghentikan reaksi, timbang produk yang bisa dikumpulkan, dan cari resep reaksi yang belum dikenal.',
  },
  topics: ['stoichiometry', 'chemical reactions', 'mole concept'],
  grade: [10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
