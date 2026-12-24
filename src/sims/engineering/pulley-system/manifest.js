export default {
  id: 'pulley-system',
  subject: 'engineering',
  title: { en: 'Pulley & Mechanical Advantage', id: 'Katrol & Keuntungan Mekanis' },
  description: {
    en: 'A crate stands on the floor, and you pull it up with a rope. Choose how many wheels the rope runs over, how heavy the crate is, and whether the wheels turn easily. A scale at the end of the rope shows how hard you pull. Two rulers show how much rope you pull and how high the crate goes. What can pulleys do for you, and what can they not do?',
    id: 'Sebuah peti berdiri di lantai, dan kamu menariknya ke atas dengan tali. Pilih berapa roda yang dilewati tali, seberapa berat petinya, dan apakah rodanya mudah berputar. Timbangan di ujung tali menunjukkan seberapa kuat kamu menarik. Dua penggaris menunjukkan berapa panjang tali yang kamu tarik dan seberapa tinggi petinya. Apa yang bisa dilakukan katrol untukmu, dan apa yang tidak bisa?',
  },
  details: () => import('./details.js'),
  topics: ['mechanics', 'simple-machines'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
