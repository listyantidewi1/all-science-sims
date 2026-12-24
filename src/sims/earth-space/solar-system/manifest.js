export default {
  id: 'solar-system',
  subject: 'earth-space',
  title: { en: 'Solar System Orrery', id: 'Model Tata Surya (Orrery)' },
  description: {
    en: 'Look down on the Sun and its eight planets and time how long each one needs for one lap. Compare their sizes with Earths side by side. Then fly from planet to planet through a picture in which sizes and distances are both true.',
    id: 'Lihat Matahari dan kedelapan planetnya dari atas, lalu ukur lama satu putaran setiap planet. Bandingkan ukurannya dengan Bumi yang dijajarkan. Setelah itu terbanglah dari planet ke planet dalam gambar yang ukuran dan jaraknya sama-sama sesuai skala.',
  },
  details: () => import('./details.js'),
  topics: ['astronomy', 'orbits'],
  grade: [4, 5, 6, 7, 8],
  hasLab: true,
  load: () => import('./sim.js'),
};
