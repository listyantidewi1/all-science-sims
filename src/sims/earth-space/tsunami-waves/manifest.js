export default {
  id: 'tsunami-waves',
  subject: 'earth-space',
  title: { en: 'Tsunami Wave Shoaling', id: 'Gelombang Tsunami: Laut Dalam ke Pantai' },
  description: {
    en: 'Launch an undersea earthquake tsunami from a deep ocean trench to a shallow coast. Measure how wave speed drops, wavelength compresses, and wave height surges by Green’s law as the seafloor rises.',
    id: 'Picu tsunami gempa bawah laut dari palung laut dalam menuju pantai dangkal. Ukur bagaimana laju gelombang melambat, panjang gelombang memendek, dan tinggi gelombang menjulang menurut hukum Green saat dasar laut mendangkal.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['oceanography', 'waves', 'earthquakes', 'hazards'],
  grade: [7, 8, 9, 10, 11],
  load: () => import('./sim.js'),
};
