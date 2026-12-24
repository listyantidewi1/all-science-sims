export default {
  id: 'sound-through-materials',
  subject: 'physics',
  title: { en: 'Sound Travels', id: 'Bunyi Merambat' },
  description: {
    en: 'An alarm clock rings, and up to 100 m away somebody listens. Put air, water, a wooden beam, a steel pipe, a string with two cups or empty space in between. Watch in slow motion how the sound gets to the ear, or whether it gets there at all. Measure how long it takes and how loud it arrives.',
    id: 'Sebuah jam beker berbunyi, dan seseorang mendengarkannya dari jarak sampai 100 m. Letakkan udara, air, balok kayu, pipa baja, benang dengan dua gelas, atau ruang hampa di antaranya. Lihat dalam gerak lambat bagaimana bunyi sampai ke telinga, atau apakah bunyinya bisa sampai. Ukur berapa lama waktunya dan seberapa keras bunyinya ketika tiba.',
  },
  topics: ['sound', 'waves', 'materials', 'vibration'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
