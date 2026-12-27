export default {
  id: 'speed-distance-time',
  subject: 'physics',
  title: { en: 'Speed, Distance and Time', id: 'Kelajuan, Jarak dan Waktu' },
  description: {
    en: 'Send a car along a 200 m road with a stopwatch running, and watch its distance–time graph grow. Race it against a runner, a cyclist or a bus whose speed you have to find yourself.',
    id: 'Jalankan mobil di jalan 200 m dengan stopwatch, dan lihat grafik jarak–waktunya terbentuk. Adu dengan pelari, pesepeda, atau bus yang kelajuannya harus kamu cari sendiri.',
  },
  topics: ['kinematics', 'speed', 'graphs'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
