export default {
  id: 'pond-ecosystem',
  subject: 'biology',
  title: { en: 'Pond Life', id: 'Kehidupan Kolam' },
  description: {
    en: 'Look into a village pond with small fish, snakeheads, a heron, a snail and very tiny living things. Sort what is alive and what is not. Then change one thing: shade, fertiliser, heat, or one kind that disappears. Let the days pass and find out who else changes. Stay for a night as well and watch the oxygen in the water.',
    id: 'Lihatlah ke dalam kolam desa: ada ikan wader, ikan gabus, burung blekok, keong, dan makhluk hidup yang sangat kecil. Kelompokkan mana yang hidup dan mana yang tidak hidup. Lalu ubah satu hal: naungan, pupuk, panas, atau satu jenis yang hilang. Lewatkan beberapa hari dan cari tahu siapa lagi yang ikut berubah. Amati juga oksigen di dalam air pada malam hari.',
  },
  topics: ['ecosystem', 'food chain', 'biotic and abiotic', 'pollution'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
