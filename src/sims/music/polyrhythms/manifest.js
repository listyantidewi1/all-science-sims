export default {
  id: 'polyrhythms',
  subject: 'music',
  title: { en: 'Polyrhythms', id: 'Poliritme' },
  description: {
    en: 'Two drums play at the same time, each with its own steady beat. Choose how many beats each drum plays in one round, set the tempo, and listen. Every beat has its place on a wooden ring, and a pointer goes round. When do the drums sound at the same moment? You can also tap along on a drum and see your error in milliseconds.',
    id: 'Dua gendang dimainkan bersamaan, masing-masing dengan ketukan tetapnya sendiri. Pilih berapa kali tiap gendang berbunyi dalam satu putaran, atur temponya, lalu dengarkan. Setiap ketukan punya tempat pada lingkaran kayu, dan sebuah penunjuk berputar. Kapan kedua gendang berbunyi pada saat yang sama? Kamu juga bisa ikut mengetuk gendang dan melihat selisih waktumu dalam milidetik.',
  },
  details: () => import('./details.js'),
  topics: ['rhythm'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
