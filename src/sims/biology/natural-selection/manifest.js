export default {
  id: 'natural-selection',
  subject: 'biology',
  title: { en: 'Natural Selection', id: 'Seleksi Alam' },
  description: {
    en: 'Watch forty generations of beetles on light sand or dark lava while birds hunt the conspicuous ones. Bury the sand under lava halfway, take the birds away, compare 20 beetles with 200, and work out from the beetles alone how dark the ground of valley X is.',
    id: 'Amati empat puluh generasi kumbang di pasir terang atau lava gelap sementara burung memburu yang mencolok. Tutupi pasir dengan lava di tengah jalan, hilangkan burungnya, bandingkan 20 kumbang dengan 200, dan simpulkan hanya dari kumbangnya seberapa gelap tanah di lembah X.',
  },
  details: () => import('./details.js'),
  topics: ['evolution', 'selection'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
