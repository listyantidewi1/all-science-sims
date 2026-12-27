export default {
  id: 'chemical-bonding',
  subject: 'chemistry',
  title: { en: 'Ionic or Covalent?', id: 'Ikatan Ion atau Kovalen?' },
  description: {
    en: 'Dip two electrodes into salt, copper, water, quartz and other substances, melt them and see when the lamp lights up. Look at the particles, compare the electronegativities, and find out what holds two unknown substances together.',
    id: 'Celupkan dua elektrode ke garam, tembaga, air, kuarsa, dan zat lain, lelehkan, lalu lihat kapan lampunya menyala. Amati partikelnya, bandingkan keelektronegatifannya, dan cari tahu apa yang mengikat dua zat misterius.',
  },
  topics: ['bonding', 'electronegativity', 'periodic-table', 'properties'],
  grade: [11],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
