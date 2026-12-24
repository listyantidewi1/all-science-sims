export default {
  id: 'tower-of-hanoi',
  subject: 'computer-science',
  title: { en: 'Tower of Hanoi', id: 'Menara Hanoi' },
  description: {
    en: 'A wooden puzzle with three pegs and up to eight disks. Move the whole tower to another peg, one disk at a time, and never put a larger disk on a smaller one. Look for the shortest way, count the moves, and find out what one more disk does.',
    id: 'Teka-teki kayu dengan tiga pasak dan paling banyak delapan cakram. Pindahkan seluruh menara ke pasak lain, satu cakram setiap kali, dan jangan pernah menaruh cakram besar di atas cakram yang lebih kecil. Cari cara tersingkat, hitung langkahnya, dan temukan apa akibatnya jika ada satu cakram lagi.',
  },
  details: () => import('./details.js'),
  topics: ['recursion', 'algorithms'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
