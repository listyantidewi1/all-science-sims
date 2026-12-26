export default {
  id: 'redox',
  subject: 'chemistry',
  title: { en: 'Redox & Oxidation Numbers', id: 'Redoks & Bilangan Oksidasi' },
  description: {
    en: 'Track oxidation numbers, electron flow, and balanced half-reactions across six classic redox reactions. Watch oxidation climb and reduction fall on an oxidation-number ladder while total electrons lost always match electrons gained.',
    id: 'Lacak bilangan oksidasi, aliran elektron, dan setengah reaksi setara pada enam reaksi redoks klasik. Amati oksidasi naik dan reduksi turun pada tangga bilangan oksidasi sementara jumlah elektron dilepas selalu sama dengan yang diterima.',
  },
  details: () => import('./details.js'),
  topics: ['redox', 'electrochemistry', 'oxidation-numbers'],
  grade: [10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
