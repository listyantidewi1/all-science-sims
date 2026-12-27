export default {
  id: 'physical-chemical-change',
  subject: 'chemistry',
  title: { en: 'Physical or Chemical Change?', id: 'Perubahan Fisika atau Kimia?' },
  description: {
    en: 'Ice melts, paper burns, iron rusts, a cake rises. Test ten everyday changes: look for signs, try to get the old substance back, weigh them in an open dish and in a closed jar, and compare the particles. Decide each time whether something new has formed.',
    id: 'Es mencair, kertas terbakar, besi berkarat, kue mengembang. Uji sepuluh perubahan sehari-hari: cari tandanya, coba kembalikan zat semula, timbang di wadah terbuka dan di stoples tertutup, dan bandingkan partikelnya. Putuskan setiap kali apakah terbentuk sesuatu yang baru.',
  },
  topics: ['matter', 'chemical-reactions'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
