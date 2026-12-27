export default {
  id: 'menstrual-cycle',
  subject: 'biology',
  title: { en: 'Hormones of the Menstrual Cycle', id: 'Hormon Siklus Menstruasi' },
  description: {
    "en": "Compare two fictional hormone timelines, track changes in the ovary and uterine lining and investigate the effect of an implantation signal.",
    "id": "Bandingkan dua contoh rekaan perubahan hormon, amati ovarium dan lapisan rahim, lalu selidiki pengaruh sinyal implantasi."
  },
  topics: ['reproductive system', 'hormones', 'feedback', 'endocrine system'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
