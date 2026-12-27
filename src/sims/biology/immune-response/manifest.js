export default {
  id: 'immune-response',
  subject: 'biology',
  title: { en: 'Immune Response and Vaccines', id: 'Respons Imun dan Vaksin' },
  description: {
    "en": "Compare daily antibody readings after different exposure histories. Does memory for B change the response to antigen A?",
    "id": "Bandingkan kadar antibodi harian untuk beberapa riwayat paparan. Apakah memori terhadap B mengubah respons terhadap antigen A?"
  },
  topics: ['immune system', 'antibodies', 'vaccination', 'memory cells'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
