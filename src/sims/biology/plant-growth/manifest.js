export default {
  id: 'plant-growth',
  subject: 'biology',
  title: { en: 'Grow a Plant', id: 'Menanam Tumbuhan' },
  description: {
    en: 'Two beans in two clear glasses of soil. Choose what you want to test: light, water or warmth. Only that one thing is different, the rest is the same for both. Then let the days go by, from the dry seed to the pods, and watch the root, the stem and the leaves. A ruler shows how tall each plant is.',
    id: 'Dua biji kacang di dalam dua gelas bening berisi tanah. Pilih apa yang ingin kamu uji: cahaya, air, atau suhu. Hanya satu hal itu yang berbeda, yang lain sama untuk keduanya. Lalu biarkan hari berjalan, dari biji kering sampai polong, dan amati akar, batang, dan daunnya. Penggaris menunjukkan tinggi tiap tanaman.',
  },
  topics: ['plants', 'living-things', 'fair-test'],
  grade: [1, 2, 3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
