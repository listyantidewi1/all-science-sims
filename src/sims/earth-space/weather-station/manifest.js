export default {
  id: 'weather-station',
  subject: 'earth-space',
  title: { en: 'My Weather Station', id: 'Stasiun Cuaca Saya' },
  description: {
    en: 'Keep a weather diary at a small weather station. Read the thermometer, the rain gauge and the wind vane, and write your readings down. Press New day for other weather, or move the time to see how one day goes on. Compare the dry season and the rainy season of a town on Java. You can also visit a town with four seasons.',
    id: 'Buatlah buku harian cuaca di sebuah stasiun cuaca kecil. Baca termometer, penakar hujan, dan penunjuk arah angin, lalu tulis bacaanmu. Tekan Hari baru untuk cuaca yang lain, atau geser waktunya untuk melihat jalannya satu hari. Bandingkan musim kemarau dan musim hujan di sebuah kota di Jawa. Kamu juga bisa mengunjungi kota dengan empat musim.',
  },
  details: () => import('./details.js'),
  topics: ['weather', 'seasons', 'measurement'],
  grade: [2, 3, 4, 5],
  hasLab: true,
  load: () => import('./sim.js'),
};
