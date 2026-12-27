export default {
  id: 'energy-transfers',
  subject: 'physics',
  title: { en: 'Energy Transfers', id: 'Perpindahan Energi' },
  description: {
    en: 'Let a cart roll down a track with two dips and a hill. Stop it anywhere, read its height and speed, and work out its energy. Then switch on friction and find out how much energy has become heat.',
    id: 'Biarkan kereta meluncur di lintasan dengan dua lembah dan satu bukit. Hentikan di mana saja, baca tinggi dan kelajuannya, lalu hitung energinya. Setelah itu tambahkan gesekan dan cari tahu berapa energi yang menjadi panas.',
  },
  topics: ['energy', 'conservation-of-energy', 'friction'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
