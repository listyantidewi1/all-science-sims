export default {
  id: 'photoelectric',
  subject: 'physics',
  title: { en: 'Photoelectric Effect', id: 'Efek Fotolistrik' },
  description: {
    en: 'Shine light on a metal in a vacuum tube and push the freed electrons back with a voltage. Find the voltage that just stops them, and see what the colour and the brightness of the light change.',
    id: 'Sinari logam di dalam tabung hampa, lalu dorong elektron yang lepas kembali dengan tegangan. Cari tegangan yang tepat menghentikannya, dan lihat apa yang diubah oleh warna dan kecerahan cahaya.',
  },
  details: () => import('./details.js'),
  topics: ['quantum', 'photons'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
