export default {
  id: 'digestive-system',
  subject: 'biology',
  title: { en: 'The Food Journey', id: 'Perjalanan Makanan' },
  description: {
    en: 'Follow one bite of rice through a see-through body, look inside every organ on the way, and read from the clock how long the food stays there. Compare a quick and a slow body, let the person swallow upside down, and find out where water and nutrients go into the blood.',
    id: 'Ikuti sesuap nasi melewati tubuh yang tembus pandang, lihat bagian dalam setiap organ, dan baca pada jam berapa lama makanan tinggal di sana. Bandingkan tubuh yang cepat dan yang lambat, coba menelan dengan tubuh terbalik, dan cari tahu di mana air dan sari makanan masuk ke darah.',
  },
  details: () => import('./details.js'),
  topics: ['human-body', 'digestion', 'organs'],
  grade: [4, 5, 6],
  hasLab: true,
  load: () => import('./sim.js'),
};
