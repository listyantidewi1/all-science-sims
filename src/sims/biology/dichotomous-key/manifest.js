export default {
  id: 'dichotomous-key',
  subject: 'biology',
  title: { en: 'Classification Key', id: 'Kunci Determinasi' },
  description: {
    en: 'Twelve organisms and one key: answer yes/no questions about a specimen and watch the candidates shrink to one name. What happens with visitor X, for which the key was not made? Then build keys of your own and measure which first question leads to a name fastest.',
    id: 'Dua belas makhluk dan satu kunci: jawab pertanyaan ya/tidak tentang sebuah spesimen dan lihat kandidat menyusut menjadi satu nama. Apa yang terjadi dengan tamu X, yang tidak termasuk dalam pembuatan kunci? Kemudian buat kuncimu sendiri dan ukur pertanyaan pertama mana yang paling cepat mengantar ke sebuah nama.',
  },
  topics: ['classification', 'dichotomous key', 'living things', 'vertebrates and invertebrates'],
  grade: [7],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
