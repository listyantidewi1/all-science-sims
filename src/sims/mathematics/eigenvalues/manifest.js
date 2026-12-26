export default {
  id: 'eigenvalues',
  subject: 'mathematics',
  title: { en: 'Eigenvalues & Eigenvectors', id: 'Nilai Eigen & Vektor Eigen' },
  description: {
    en: 'Spin a vector v around the unit circle and watch how a 2×2 matrix transforms it into Av. Find the special directions where Av stays on the same line as v (Av = λv), and compare real, repeated shear, and complex rotation cases.',
    id: 'Putar vektor v mengelilingi lingkaran satuan dan amati bagaimana matriks 2×2 mengubahnya menjadi Av. Temukan arah khusus saat Av tetap segaris dengan v (Av = λv), lalu bandingkan kasus nilai eigen real, geseran berulang, dan rotasi kompleks.',
  },
  details: () => import('./details.js'),
  topics: ['linear-algebra', 'matrices', 'vectors'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
