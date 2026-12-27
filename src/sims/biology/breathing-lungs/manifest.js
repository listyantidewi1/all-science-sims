export default {
  id: 'breathing-lungs',
  subject: 'biology',
  title: { en: 'How We Breathe', id: 'Cara Kita Bernapas' },
  description: {
    en: 'Pull the rubber sheet of a bell-jar lung with the tube open and closed and read the pressure. Then watch the breathing curve of people who rest, walk and run, count breaths and work out the air per minute. Does patient X, who breathes fast, get enough? Follow a spot of blood along an air sac to see it take up oxygen.',
    id: 'Tarik lembar karet model paru-paru dari toples dengan pipa terbuka dan tertutup, lalu baca tekanannya. Kemudian amati kurva pernapasan orang yang beristirahat, berjalan, dan berlari, hitung napasnya, dan cari udara per menit. Apakah pasien X yang bernapas cepat mendapat cukup udara? Ikuti setitik darah menyusuri alveolus dan lihat darah mengambil oksigen.',
  },
  topics: ['respiration', 'human-body'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
