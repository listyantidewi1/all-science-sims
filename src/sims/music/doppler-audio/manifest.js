export default {
  id: 'doppler-audio',
  subject: 'music',
  title: { en: 'Doppler Effect (Audio)', id: 'Efek Doppler (Audio)' },
  description: {
    en: 'Compare the pitch of an approaching and receding siren. Follow the wavefronts or turn on sound to hear when the change reaches a listener beside the road.',
    id: 'Bandingkan nada sirene yang mendekat dan menjauh. Ikuti muka gelombang atau nyalakan bunyi untuk mendengar kapan perubahan nada sampai ke pendengar di tepi jalan.',
  },
  details: () => import('./details.js'),
  topics: ['acoustics', 'waves'],
  grade: [9, 10, 11, 12],
  load: () => import('./sim.js'),
};
