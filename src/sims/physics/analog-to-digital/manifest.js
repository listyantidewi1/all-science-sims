export default {
  id: 'analog-to-digital',
  subject: 'physics',
  title: { en: 'Analog to Digital', id: 'Analog ke Digital' },
  description: {
    en: 'Turn a sound into numbers. Choose how often it is measured and with how many bits, read the numbers that are stored, and find out which tone comes out again. Discover why too few samples give a wrong tone, and find the true frequency of an unknown whistle.',
    id: 'Ubah bunyi menjadi angka. Pilih seberapa sering bunyi diukur dan dengan berapa bit, baca angka yang disimpan, dan cari tahu nada mana yang keluar kembali. Temukan mengapa terlalu sedikit cuplikan memberi nada yang salah, dan cari frekuensi sebenarnya dari peluit tak dikenal.',
  },
  topics: ['digital signals', 'sampling', 'quantisation', 'Nyquist theorem', 'binary'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
