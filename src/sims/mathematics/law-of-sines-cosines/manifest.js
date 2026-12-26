export default {
  id: 'law-of-sines-cosines',
  subject: 'mathematics',
  title: { en: 'Law of Sines & Cosines', id: 'Aturan Sinus & Kosinus' },
  description: {
    en: 'Solve any non-right triangle with SAS, SSS, or SSA controls. Watch the swinging radius arc in the SSA ambiguous case reveal why 0, 1, or 2 triangles can form, and verify a/sin A = b/sin B = c/sin C = 2R live.',
    id: 'Selesaikan sembarang segitiga non-siku-siku dengan mode SAS, SSS, atau SSA. Amati busur ayunan pada kasus ambigu SSA yang menjelaskan mengapa terbentuk 0, 1, atau 2 segitiga, serta periksa a/sin A = b/sin B = c/sin C = 2R secara langsung.',
  },
  details: () => import('./details.js'),
  topics: ['trigonometry', 'triangles', 'geometry'],
  grade: [9, 10, 11, 12],
  hasLab: true,
  load: () => import('./sim.js'),
};
