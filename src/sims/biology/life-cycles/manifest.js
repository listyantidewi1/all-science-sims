export default {
  id: 'life-cycles',
  subject: 'biology',
  title: { en: 'Life Cycles', id: 'Daur Hidup' },
  description: {
    en: 'Put the pictures of a butterfly, a grasshopper, a frog, a chicken or a bean plant into the ring in the right order. Then follow their lives day by day. What do the young ones look like, and who is grown up first?',
    id: 'Pasang gambar kupu-kupu, belalang, katak, ayam, atau tanaman kacang di lingkaran dengan urutan yang benar. Lalu ikuti hidupnya hari demi hari. Seperti apa anaknya, dan siapa yang paling dulu dewasa?',
  },
  topics: ['life-cycles', 'living-things', 'growth'],
  grade: [2, 3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
