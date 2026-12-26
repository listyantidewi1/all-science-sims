export default {
  id: 'function-plotter',
  subject: 'mathematics',
  title: { en: 'Function Plotter', id: 'Penggambar Fungsi' },
  description: {
    en: 'Type a real-valued function of x using numbers, powers and the supported functions, such as x^2 - 3 or sin(2x)/x, and watch the page draw it. Letters like a and b become sliders. Roots, turning points and asymptotes are found for you, and you can move a point along the curve.',
    id: 'Ketik fungsi x bernilai real memakai angka, pangkat, dan fungsi yang didukung, misalnya x^2 - 3 atau sin(2x)/x, lalu lihat halaman ini menggambarnya. Huruf seperti a dan b menjadi penggeser. Akar, titik balik, dan asimtot dicarikan, dan kamu bisa menggerakkan sebuah titik di sepanjang kurva.',
  },
  hasLab: true,
  details: () => import('./details.js'),
  topics: ['algebra', 'graphing'],
  grade: [9, 10, 11, 12],
  load: () => import('./sim.js'),
};
