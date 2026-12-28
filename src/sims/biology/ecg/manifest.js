export default {
  id: 'ecg',
  subject: 'biology',
  title: { en: 'ECG / Heart Rhythm', id: 'EKG / Irama Jantung' },
  description: {
    en: 'Step through P, QRS and T on a heart diagram. Compare six seconds of rhythm at rest and during a sprint, then try a missed beat.',
    id: 'Ikuti P, QRS, dan T pada diagram jantung. Bandingkan irama selama enam detik saat istirahat dan berlari cepat, lalu coba satu denyut yang terlewat.',
  },
  details: () => import('./details.js'),
  topics: ['physiology', 'heart'],
  grade: [10, 11, 12, 13],
  load: () => import('./sim.js'),
};
