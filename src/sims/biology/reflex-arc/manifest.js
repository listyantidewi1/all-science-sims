export default {
  id: 'reflex-arc',
  subject: 'biology',
  title: { en: 'Reflex Arc', id: 'Lengkung Refleks' },
  description: {
    "en": "Trace a simulated knee reflex and hand withdrawal. Time the spinal route, compare a route via the brain and test your response to an on-screen signal.",
    "id": "Telusuri simulasi refleks lutut dan gerak menarik tangan. Ukur waktu jalur spinal, bandingkan dengan jalur lewat otak dan uji reaksimu terhadap isyarat di layar."
  },
  topics: ['nervous system', 'reflex', 'neurons', 'homeostasis'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
