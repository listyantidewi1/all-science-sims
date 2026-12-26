export default {
  id: 'derivative',
  subject: 'mathematics',
  title: { en: 'Derivative as Tangent Slope', id: 'Turunan sebagai Kemiringan Garis Singgung' },
  description: {
    en: 'Type any function or choose an example, drag a point along the curve, and watch its tangent line rotate while the lower graph plots its derivative f\'(x).',
    id: 'Ketik fungsi apa saja atau pilih contoh, seret titik di sepanjang kurva, lalu amati garis singgungnya berputar sementara grafik di bawah menggambar turunannya f\'(x).',
  },
  details: () => import('./details.js'),
  topics: ['calculus', 'derivatives'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
