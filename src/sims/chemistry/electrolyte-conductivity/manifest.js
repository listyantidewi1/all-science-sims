export default {
  id: 'electrolyte-conductivity',
  subject: 'chemistry',
  title: { en: 'Electrolytes and Conductivity', id: 'Daya Hantar Listrik Larutan' },
  description: {
    en: 'Dip a tester into salt, sugar, alcohol, acids, ammonia and water, read the current and watch the lamp. Look at the dissolved particles, dilute, and find out whether an acid without a label is strong or weak.',
    id: 'Celupkan alat uji ke garam, gula, alkohol, asam, amonia, dan air, baca arusnya dan amati lampunya. Lihat partikel terlarutnya, encerkan, dan cari tahu apakah asam tanpa label itu kuat atau lemah.',
  },
  topics: ['solutions', 'electrolytes', 'acids and bases', 'electrochemistry'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
