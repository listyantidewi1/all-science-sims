export default {
  id: 'radioactive-decay',
  subject: 'chemistry',
  title: { en: 'Radioactive Decay & Half-Life', id: 'Peluruhan Radioaktif & Waktu Paruh' },
  description: {
    en: 'Follow up to 1000 unstable nuclei and measure how long it takes until half are left. Compare several samples, watch one marked nucleus that nobody can predict, and name an unknown isotope from its half-life.',
    id: 'Ikuti sampai 1000 inti tidak stabil dan ukur berapa lama sampai tersisa separuhnya. Bandingkan beberapa sampel, amati satu inti bertanda yang tidak bisa diramalkan siapa pun, dan kenali isotop misterius dari waktu paruhnya.',
  },
  details: () => import('./details.js'),
  topics: ['nuclear', 'kinetics'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
