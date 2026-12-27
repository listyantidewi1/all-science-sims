export default {
  id: 'double-circulation',
  subject: 'biology',
  title: { en: 'Two Loops of Blood', id: 'Peredaran Darah Ganda' },
  description: {
    en: 'Travel with one drop of blood: from the great veins through the right heart to the lungs, back to the left heart and out into the body. A probe shows pressure, oxygen load and flow at every place. Compare resting with running, narrowed arteries with a blocked heart artery, and find out what is wrong with patient X.',
    id: 'Ikuti setetes darah: dari vena besar melalui jantung kanan ke paru-paru, kembali ke jantung kiri, lalu ke seluruh tubuh. Alat ukur menunjukkan tekanan, muatan oksigen, dan aliran di setiap tempat. Bandingkan istirahat dengan berlari, arteri yang menyempit dengan arteri jantung yang tersumbat, dan temukan apa yang salah pada pasien X.',
  },
  topics: ['circulatory system', 'heart', 'blood pressure', 'double circulation', 'cardiovascular disease'],
  grade: [8],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
