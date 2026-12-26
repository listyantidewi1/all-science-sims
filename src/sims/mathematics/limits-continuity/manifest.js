export default {
  id: 'limits-continuity',
  subject: 'mathematics',
  title: { en: 'Limits & Continuity', id: 'Limit & Kekontinuan' },
  description: {
    en: 'Type any function or pick a classic case (hole, jump, asymptote, or continuous curve). Slide x toward c from both sides to compare left-hand limit, right-hand limit, and f(c).',
    id: 'Ketik fungsi apa saja atau pilih kasus klasik (lubang, lompatan, asimtot, atau kurva kontinu). Dekati titik c dari kiri dan kanan untuk membandingkan limit kiri, limit kanan, dan f(c).',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['calculus', 'limits', 'graphs'],
  grade: [11, 12],
  load: () => import('./sim.js'),
};
