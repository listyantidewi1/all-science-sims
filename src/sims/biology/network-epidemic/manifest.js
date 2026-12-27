export default {
  id: 'network-epidemic',
  subject: 'biology',
  title: { en: 'Epidemic on a Network', id: 'Epidemi pada Jaringan' },
  description: {
    en: 'Follow an illness through villages of 200 people, contact by contact. Change how people meet, find out why some outbreaks die at once, and decide who should get the few doses of vaccine. Ten villages at once show what is chance and what is not.',
    id: 'Ikuti penyakit melalui desa berisi 200 orang, dari kontak ke kontak. Ubah cara orang bertemu, cari tahu mengapa sebagian wabah langsung padam, dan tentukan siapa yang mendapat sedikit dosis vaksin yang ada. Sepuluh desa sekaligus menunjukkan mana yang kebetulan dan mana yang bukan.',
  },
  details: () => import('./details.js'),
  topics: ['epidemiology', 'networks'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
