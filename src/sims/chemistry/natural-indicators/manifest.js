export default {
  id: 'natural-indicators',
  subject: 'chemistry',
  title: { en: 'Natural Indicators in the Kitchen', id: 'Indikator Alami di Dapur' },
  description: {
    en: 'Test everyday kitchen liquids using plant extracts — butterfly pea flower (bunga telang), turmeric (kunyit), red cabbage, and hibiscus. Add drops, watch real botanical colour shifts, and classify acids, neutrals, and bases.',
    id: 'Uji cairan dapur sehari-hari memakai ekstrak tumbuhan — bunga telang, kunyit, kubis ungu, dan kembang sepatu. Teteskan ekstraknya, amati perubahan warna alami, lalu kelompokkan asam, netral, dan basa.',
  },
  details: () => import('./details.js'),
  topics: ['acids-bases', 'indicators', 'everyday-science'],
  grade: [4, 5, 6, 7],
  hasLab: true,
  load: () => import('./sim.js'),
};
