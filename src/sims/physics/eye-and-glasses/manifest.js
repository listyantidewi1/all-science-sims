export default {
  id: 'eye-and-glasses',
  subject: 'physics',
  title: { en: 'The Eye and Corrective Lenses', id: 'Mata dan Kacamata' },
  description: {
    en: 'Look inside an eye. Make the eyeball too long or too short, see where the rays meet, and find the glasses that bring them together on the retina. Then see what the focus muscles can do for a book at 25 cm, in a young eye and in an older one.',
    id: 'Lihat ke dalam mata. Buat bola mata terlalu panjang atau terlalu pendek, lihat di mana sinar bertemu, dan temukan kacamata yang mempertemukannya di retina. Lalu lihat apa yang bisa dilakukan otot fokus untuk buku pada jarak 25 cm, pada mata muda dan mata tua.',
  },
  topics: ['optics', 'lenses', 'human body'],
  grade: [8, 9, 10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
