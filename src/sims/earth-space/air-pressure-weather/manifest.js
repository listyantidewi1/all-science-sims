export default {
  id: 'air-pressure-weather',
  subject: 'earth-space',
  title: { en: 'Air Pressure and Weather', id: 'Tekanan Udara dan Cuaca' },
  description: {
    en: 'Sail a ship with a barometer through a weather map. Measure how the wind depends on the distance between isobars and on latitude, see why it spirals into a low, and then find the centres of three hidden storms.',
    id: 'Layarkan kapal dengan barometer melintasi peta cuaca. Ukur bagaimana angin bergantung pada jarak antarisobar dan pada lintang, lihat mengapa angin berpusar masuk ke pusat rendah, lalu temukan pusat tiga badai tersembunyi.',
  },
  topics: ['weather', 'atmosphere', 'air-pressure'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
