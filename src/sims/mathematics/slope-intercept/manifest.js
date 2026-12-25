export default {
  id: 'slope-intercept',
  subject: 'mathematics',
  title: { en: 'Slope-Intercept y = mx + b', id: 'Persamaan Garis Lurus y = mx + b' },
  description: {
    en: 'Drag two points on the line and watch the slope m and y-intercept b update in real time. The rise-over-run triangle shows the geometric meaning of slope, while the virtual lab lets you verify y = mx + b.',
    id: 'Seret dua titik pada garis dan lihat gradien m serta titik potong sumbu y (b) langsung berubah. Segitiga naik-per-geser menunjukkan makna geometris gradien, dan lab virtual membantumu menguji persamaan y = mx + b.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['algebra', 'graphs'],
  grade: [7, 8, 9, 10],
  load: () => import('./sim.js'),
};
