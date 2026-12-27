export default {
  id: 'river-health',
  subject: 'biology',
  title: { en: 'River Health', id: 'Kesehatan Sungai' },
  description: {
    en: 'Travel down a river of 100 km with an oxygen meter and a net. Let a village, a farm and a factory pollute it and find out where the oxygen is lowest, which animals survive and what a treatment plant can do. Then solve the case of River X, where fish are dying although the factory says it is not to blame.',
    id: 'Susuri sungai sepanjang 100 km dengan pengukur oksigen dan jaring. Biarkan desa, sawah, dan pabrik mencemarinya, lalu cari di mana oksigen paling rendah, hewan apa yang bertahan, dan apa yang bisa dilakukan instalasi pengolahan. Kemudian pecahkan kasus Sungai X, tempat ikan mati padahal pabrik mengaku tidak bersalah.',
  },
  topics: ['ecosystems', 'water pollution', 'dissolved oxygen', 'eutrophication', 'bioindicators'],
  grade: [7, 8, 9],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
