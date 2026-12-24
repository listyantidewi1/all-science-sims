export default {
  id: 'energy-chain',
  subject: 'physics',
  title: { en: 'Energy Chain', id: 'Rantai Energi' },
  description: {
    en: 'Where does the light of a lamp come from, and where does the energy go after that? Build chains from a battery, food, a high lake or the Sun to a lamp, a radio, a kettle or a child on a bike. Then send energy through your chain and count where it arrives.',
    id: 'Dari mana asal cahaya lampu, dan ke mana energinya pergi setelah itu? Susun rantai dari baterai, makanan, waduk di tempat tinggi, atau Matahari sampai ke lampu, radio, teko listrik, atau anak bersepeda. Lalu kirim energi lewat rantaimu dan hitung di mana energi itu sampai.',
  },
  topics: ['energy', 'energy forms', 'energy transformation', 'heat'],
  grade: [3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
