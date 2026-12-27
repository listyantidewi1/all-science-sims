export default {
  id: 'mutations',
  subject: 'biology',
  title: { en: 'Mutations', id: 'Mutasi' },
  description: {
    en: 'Change the real human gene for beta-globin, one base at a time. Swap, add or remove bases in any of its 147 codons and see what becomes of the whole protein. Then read the genes of three people, find the single change in each and predict what it does.',
    id: 'Ubah gen manusia yang sebenarnya untuk beta-globin, satu basa setiap kali. Ganti, sisipkan, atau hilangkan basa di salah satu dari 147 kodonnya dan lihat apa jadinya seluruh protein. Lalu baca gen tiga orang, temukan satu perubahan pada masing-masing, dan ramalkan akibatnya.',
  },
  topics: ['genetics', 'mutation', 'protein synthesis', 'genetic code'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
