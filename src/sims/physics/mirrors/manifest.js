export default {
  id: 'mirrors',
  subject: 'physics',
  title: { en: 'Curved Mirrors', id: 'Cermin Lengkung' },
  description: {
    en: 'Put an object in front of a concave or a convex mirror and move a screen until the image on it is sharp. Measure where the image is and how tall, and find out when no screen can catch it.',
    id: 'Letakkan benda di depan cermin cekung atau cembung, lalu geser layar sampai bayangannya tajam. Ukur letak dan tinggi bayangan, dan cari tahu kapan tidak ada layar yang bisa menangkapnya.',
  },
  details: () => import('./details.js'),
  topics: ['optics'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
