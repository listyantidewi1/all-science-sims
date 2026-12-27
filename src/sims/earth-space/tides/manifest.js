export default {
  id: 'tides',
  subject: 'earth-space',
  title: { en: 'Tides', id: 'Pasang Surut' },
  description: {
    en: 'Measure the water level on a coast for two days or a whole month. Let the Moon and the Sun pull alone or together, find the distance of an unknown Moon, and compare with the tides measured in Bagansiapiapi and Tanjung Priok.',
    id: 'Ukur tinggi air di pantai selama dua hari atau sebulan penuh. Biarkan Bulan dan Matahari menarik sendiri-sendiri atau bersama, tentukan jarak Bulan yang tidak diketahui, dan bandingkan dengan pasang yang diukur di Bagansiapiapi dan Tanjung Priok.',
  },
  details: () => import('./details.js'),
  topics: ['gravity', 'tides'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
