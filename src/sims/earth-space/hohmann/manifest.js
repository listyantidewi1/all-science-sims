export default {
  id: 'hohmann',
  subject: 'earth-space',
  title: { en: 'Hohmann Transfer Orbit', id: 'Orbit Transfer Hohmann' },
  description: {
    "en": "Follow a spacecraft between circular orbits. Measure two changes in speed and use the travel time to identify an unknown orbit.",
    "id": "Ikuti wahana yang berpindah antarorbit lingkaran. Ukur dua perubahan laju dan gunakan waktu tempuh untuk mengenali orbit yang belum diketahui."
  },
  details: () => import('./details.js'),
  topics: ['astrodynamics', 'orbits'],
  grade: [12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
