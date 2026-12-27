export default {
  id: 'blood-glucose',
  subject: 'biology',
  title: { en: 'Blood Sugar Control', id: 'Pengaturan Gula Darah' },
  description: {
    "en": "Follow glucose through a fictional three-hour experiment. Change one input at a time and track the liver store and hormone signals.",
    "id": "Ikuti glukosa dalam percobaan rekaan tiga jam. Ubah satu masukan setiap kali dan amati cadangan hati serta sinyal hormon."
  },
  topics: ['homeostasis', 'endocrine system', 'negative feedback', 'diabetes'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
