export default {
  id: 'newtons-method',
  subject: 'mathematics',
  title: { en: "Newton's Method for Roots", id: 'Metode Newton untuk Akar' },
  description: {
    en: 'Type any function or pick an example and choose a starting guess x₀. Watch each tangent line drop to the x-axis — dazzlingly fast near a root, and surprising when it overshoots.',
    id: 'Ketik fungsi apa saja atau pilih contoh lalu tentukan tebakan awal x₀. Amati tiap garis singgung turun ke sumbu-x — sangat cepat dekat akar, dan mengejutkan saat melompat terlalu jauh.',
  },
  details: () => import('./details.js'),
  topics: ['numerical', 'roots'],
  grade: [12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
