export default {
  id: 'chord-builder',
  subject: 'music',
  title: { en: 'Chord Builder', id: 'Pembangun Akord' },
  description: {
    en: 'A piano with twenty keys. Press three or more keys, count the steps between them, and hear and see what they do together. Find out which steps make a major chord, which make a minor chord, and build your own chords on any key.',
    id: 'Piano dengan dua puluh tuts. Tekan tiga tuts atau lebih, hitung langkah di antaranya, lalu dengar dan lihat bunyi gabungannya. Cari tahu langkah mana yang membentuk akord mayor dan mana yang membentuk akord minor, lalu bangun akordmu sendiri dari tuts mana saja.',
  },
  details: () => import('./details.js'),
  topics: ['harmony'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
