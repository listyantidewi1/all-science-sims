export default {
  id: 'inclined-plane',
  subject: 'physics',
  title: { en: 'Inclined Plane with Friction', id: 'Bidang Miring dengan Gesekan' },
  description: {
    en: 'Set a block down on a ramp and find the angle at which it begins to slide. Time the slide to measure its acceleration, compare light and heavy blocks, and see how weight, normal force and friction share the work.',
    id: 'Letakkan balok di bidang miring dan cari sudut saat balok mulai meluncur. Ukur waktunya untuk menemukan percepatan, bandingkan balok ringan dan berat, dan amati peran berat, gaya normal, dan gesekan.',
  },
  details: () => import('./details.js'),
  topics: ['mechanics', 'forces'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
