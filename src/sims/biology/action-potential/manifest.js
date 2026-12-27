export default {
  id: 'action-potential',
  subject: 'biology',
  title: { en: 'Neuron Action Potential', id: 'Potensial Aksi Neuron' },
  description: {
    en: 'Send pulses of current into the giant axon of a squid and find out when it fires. Watch the sodium and potassium gates, measure how soon it can fire again, take sodium out of the water and test two unknown substances. Worked out with the equations of Hodgkin and Huxley.',
    id: 'Kirim pulsa arus ke akson raksasa cumi-cumi dan cari tahu kapan akson itu menembak. Amati gerbang natrium dan kalium, ukur seberapa cepat akson bisa menembak lagi, kurangi natrium di dalam air, dan uji dua zat yang tidak dikenal. Dihitung dengan persamaan Hodgkin dan Huxley.',
  },
  details: () => import('./details.js'),
  topics: ['neuroscience', 'physiology'],
  grade: [11, 12, 13],
  hasLab: true,
  load: () => import('./sim.js'),
};
