export default {
  id: 'particle-model',
  subject: 'chemistry',
  title: { en: 'Particle Model of Matter', id: 'Model Partikel Zat' },
  description: {
    en: 'Heat ice until it is steam and watch the particles shake, flow and fly apart while a graph draws the temperature. Find out why it stops rising twice, name an unknown substance from its graph, and see how a smaller space or a higher temperature changes the pressure of a gas.',
    id: 'Panaskan es sampai menjadi uap dan amati partikelnya bergetar, mengalir, dan terbang terpisah sementara grafik menggambar suhunya. Cari tahu mengapa suhu dua kali berhenti naik, kenali zat misterius dari grafiknya, dan lihat bagaimana ruang yang lebih sempit atau suhu yang lebih tinggi mengubah tekanan gas.',
  },
  topics: ['states-of-matter', 'kinetic-theory', 'changes-of-state'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
