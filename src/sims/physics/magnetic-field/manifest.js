export default {
  id: 'magnetic-field',
  subject: 'physics',
  title: { en: 'Magnetic Field around a Wire', id: 'Medan Magnet di Sekitar Kawat' },
  description: {
    en: 'A wire carrying current generates concentric circles of magnetic field around it. Move a probe and compare the field at different distances and currents.',
    id: 'Kawat berarus menghasilkan lingkaran konsentrik medan magnet di sekitarnya. Geser sensor dan bandingkan medan pada jarak dan arus yang berbeda.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['electromagnetism', 'magnetism'],
  grade: [10, 11, 12],
  load: () => import('./sim.js'),
};
