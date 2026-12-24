export default {
  id: 'forest-and-flood',
  subject: 'climate',
  title: { en: 'Forest, Rain and Flood', id: 'Hutan, Hujan, dan Banjir' },
  description: {
    en: 'The same rain falls on two slopes above two villages. One slope has forest, the other one has been cleared. Follow the water: some stays on the leaves, some soaks into the soil, some runs down to the river. Choose how much it rains and how much forest there is, and find out what a forest can do for the village and what it cannot do.',
    id: 'Hujan yang sama turun di dua lereng di atas dua desa. Lereng yang satu berhutan, lereng yang lain sudah gundul. Ikuti airnya: ada yang tertahan di daun, ada yang meresap ke tanah, dan ada yang mengalir ke sungai. Atur banyaknya hujan dan luas hutannya, lalu cari tahu apa yang dapat dan apa yang tidak dapat dilakukan hutan untuk desa itu.',
  },
  topics: ['forests', 'floods', 'erosion', 'water cycle', 'climate mitigation'],
  grade: [3, 4],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
