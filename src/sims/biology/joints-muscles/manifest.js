export default {
  id: 'joints-muscles',
  subject: 'biology',
  title: { en: 'Skeleton, Joints & Antagonistic Muscles', id: 'Rangka, Sendi & Otot Antagonis' },
  description: {
    en: 'Flex and extend a human arm to see how the biceps and triceps work as an antagonistic pair around the elbow hinge joint. Measure lever force for different loads and compare four major joint types.',
    id: 'Tekuk dan luruskan lengan manusia untuk melihat kerja otot bisep dan trisep secara antagonis pada sendi engsel siku. Ukur gaya otot untuk berbagai beban dan bandingkan empat jenis sendi utama.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['human-body', 'musculoskeletal', 'levers'],
  grade: [5, 8, 11],
  load: () => import('./sim.js'),
};
