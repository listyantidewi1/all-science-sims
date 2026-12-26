export default {
  id: 'riemann',
  subject: 'mathematics',
  title: { en: 'Riemann Sums (Integration)', id: 'Jumlah Riemann (Integrasi)' },
  description: {
    en: 'Type any function or pick an example and approximate its signed area with rectangles or trapezoids. Slide N up to 200 and compare left, right, midpoint, and trapezoidal sums.',
    id: 'Ketik fungsi apa saja atau pilih contoh lalu dekati luas bertandanya dengan persegi panjang atau trapesium. Geser N sampai 200 dan bandingkan jumlah kiri, kanan, titik tengah, dan trapesium.',
  },
  details: () => import('./details.js'),
  topics: ['calculus', 'integration'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
