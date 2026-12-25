export default {
  id: 'punnett-square',
  subject: 'biology',
  title: { en: 'Punnett Square', id: 'Diagram Punnett' },
  description: {
    en: 'Cross two pea-plant parents for one or two genes and explore how alleles combine into offspring genotypes and phenotypes.',
    id: 'Silangkan dua induk tanaman ercis untuk satu atau dua gen, lalu amati bagaimana alel bergabung membentuk genotipe dan fenotipe keturunan.',
  },
  details: () => import('./details.js'),
  topics: ['genetics', 'mendelian'],
  grade: [8, 9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
