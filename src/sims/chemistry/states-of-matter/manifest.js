export default {
  id: 'states-of-matter',
  subject: 'chemistry',
  title: { en: 'Ice, Water, Steam', id: 'Es, Air, Uap' },
  description: {
    en: 'A glass dish stands on a plate that heats and cools. Put ice, chocolate, candle wax or coconut oil in the dish and change the temperature from −20 °C to 120 °C. Beside the dish you see the particles of the material, drawn as a model. What do they do when the material melts, sets again or boils?',
    id: 'Sebuah cawan kaca berdiri di atas pelat yang bisa memanaskan dan mendinginkan. Masukkan es, cokelat, lilin, atau minyak kelapa ke dalam cawan, lalu ubah suhunya dari −20 °C sampai 120 °C. Di samping cawan kamu melihat partikel bahan itu, digambar sebagai model. Apa yang dilakukan partikelnya saat bahan mencair, mengeras lagi, atau mendidih?',
  },
  topics: ['states-of-matter', 'particles', 'heat'],
  grade: [3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
