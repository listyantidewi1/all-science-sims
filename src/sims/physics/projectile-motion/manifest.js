export default {
  id: 'projectile-motion',
  subject: 'physics',
  title: { en: 'Projectile Motion', id: 'Gerak Parabola' },
  description: {
    en: 'Launch a projectile and explore how angle, launch speed, gravity, and air drag shape its path, peak height, and range.',
    id: 'Luncurkan proyektil dan selidiki bagaimana sudut, kelajuan awal, gravitasi, dan hambatan udara membentuk lintasan, tinggi puncak, dan jangkauannya.',
  },
  details: () => import('./details.js'),
  topics: ['kinematics', 'gravity'],
  grade: [9, 10, 11],
  hasLab: true,
  load: () => import('./sim.js'),
};
