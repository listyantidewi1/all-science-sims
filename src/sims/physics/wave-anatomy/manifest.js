export default {
  id: 'wave-anatomy',
  subject: 'physics',
  title: { en: 'Wave Anatomy', id: 'Anatomi Gelombang' },
  description: {
    en: 'One source shakes a rope and a spring at the same time. Watch the wave set off, time it with a clock, and measure it with a ruler you can drag. Find crests, troughs, compressions and rarefactions, and discover what sets the speed of a wave.',
    id: 'Satu sumber menggetarkan tali dan pegas pada saat yang sama. Amati gelombangnya mulai merambat, ukur waktunya dengan jam, dan ukur panjangnya dengan penggaris yang bisa diseret. Temukan puncak, lembah, rapatan, dan renggangan, serta apa yang menentukan cepat rambat gelombang.',
  },
  topics: ['waves', 'oscillation', 'wavelength', 'frequency'],
  grade: [8, 9, 10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
