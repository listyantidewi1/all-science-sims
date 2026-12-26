export default {
  id: 'blood-types',
  subject: 'biology',
  title: { en: 'Blood Types & Transfusion (ABO & Rh)', id: 'Golongan Darah & Transfusi (ABO & Rh)' },
  description: {
    en: 'Run an antisera blood-typing card (Anti-A, Anti-B, Anti-D) to watch real-time agglutination clumping and test donor–recipient red blood cell compatibility across all eight ABO and Rh blood types.',
    id: 'Lakukan uji golongan darah dengan serum Anti-A, Anti-B, dan Anti-D untuk mengamati aglutinasi (penggumpalan) serta uji kecocokan transfusi sel darah merah pada delapan golongan darah ABO dan Rh.',
  },
  details: () => import('./details.js'),
  topics: ['human-body', 'blood', 'immune-system', 'genetics'],
  grade: [8, 9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
