export default {
  id: 'cardiac-cycle',
  subject: 'biology',
  title: { en: 'Cardiac Cycle', id: 'Siklus Jantung' },
  description: {
    en: 'Follow blood through the left ventricle. Pause a heartbeat and match the two valves to the moving point on a pressure–volume graph.',
    id: 'Ikuti aliran darah melalui bilik kiri. Kamu bisa menjeda detak jantung dan mencocokkan posisi kedua katup dengan titik pada grafik tekanan dan volume.',
  },
  details: () => import('./details.js'),
  topics: ['physiology'],
  grade: [10, 11, 12, 13],
  load: () => import('./sim.js'),
};
