export default {
  id: 'food-web',
  subject: 'biology',
  title: { en: 'Food Web Builder', id: 'Jaring-Jaring Makanan' },
  description: {
    en: 'Who eats whom in a rice field? Draw the arrows between frogs, eagles, rice, decomposers, rats, snakes and grasshoppers. Follow the energy from the rice to the last eater. Then take one kind away, let ten years pass and see how the others change.',
    id: 'Siapa memakan siapa di sawah? Gambarlah panah di antara katak, elang, padi, pengurai, tikus, ular, dan belalang. Ikuti energinya dari padi sampai pemakan terakhir. Lalu hilangkan satu jenis, lewatkan sepuluh tahun, dan lihat bagaimana yang lain berubah.',
  },
  details: () => import('./details.js'),
  topics: ['ecology'],
  grade: [4, 5, 6, 7, 8],
  hasLab: true,
  load: () => import('./sim.js'),
};
