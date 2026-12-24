export default {
  id: 'mirror-reflection',
  subject: 'physics',
  title: { en: 'Mirror Game', id: 'Permainan Cermin' },
  description: {
    en: 'Shine a thin beam of light from a torch onto a flat mirror and measure where it goes. Find the place behind the mirror where the image of a toy duck seems to be. Ask a robot in front of a large mirror what a mirror really does with left and right. Then turn and move mirrors in three puzzles, so that the light finds its way past the books to the target.',
    id: 'Arahkan berkas cahaya tipis dari senter ke cermin datar dan ukur ke mana cahaya itu pergi. Cari tempat di belakang cermin di mana bayangan bebek mainan tampak berada. Amati robot di depan cermin besar untuk mengetahui apa yang sebenarnya dilakukan cermin dengan kiri dan kanan. Lalu putar dan geser cermin dalam tiga teka-teki supaya cahaya dapat melewati buku-buku dan sampai ke sasaran.',
  },
  topics: ['light', 'reflection', 'mirrors', 'angles'],
  grade: [5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
