export default {
  id: 'tower-of-hanoi',
  subject: 'computer-science',
  title: { en: 'Tower of Hanoi', id: 'Menara Hanoi' },
  description: {
    en: 'Move the entire stack of N disks from peg A to peg C, never placing a larger disk on a smaller one. Solve it by hand by clicking pegs, or hit "Auto-solve" to watch the recursive algorithm at work. The fewest moves for N disks is 2^N − 1, the famous Hanoi count, and Auto-solve uses exactly that many.',
    id: 'Pindahkan tumpukan N cakram dari pasak A ke C, jangan pernah menaruh cakram lebih besar di atas yang lebih kecil. Selesaikan dengan mengklik pasak, atau tekan "Auto-solve" untuk menonton algoritma rekursif bekerja. Jumlah langkah tersedikit untuk N cakram adalah 2^N − 1, bilangan Hanoi yang terkenal, dan Auto-solve memakai tepat sebanyak itu.',
  },
  details: () => import('./details.js'),
  topics: ['recursion', 'algorithms'],
  grade: [5, 6, 7, 8, 9],
  load: () => import('./sim.js'),
};
