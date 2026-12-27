export default {
  id: 'motion-graphs',
  subject: 'physics',
  title: { en: 'Motion Graphs', id: 'Grafik Gerak' },
  description: {
    en: 'Drive a car along a straight road and watch its position and velocity graphs grow. Choose two moments, read both graphs, and find out what steepness and area tell you. Then try to drive a graph that is given.',
    id: 'Kemudikan mobil di jalan lurus dan lihat grafik posisi dan kecepatannya terbentuk. Pilih dua saat, baca kedua grafik, lalu cari tahu arti kecuraman dan luasnya. Setelah itu coba mengemudi sesuai grafik yang diberikan.',
  },
  topics: ['kinematics', 'graphs', 'velocity', 'GLB', 'GLBB'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
