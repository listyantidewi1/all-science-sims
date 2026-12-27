export default {
  id: 'plant-tropisms',
  subject: 'biology',
  title: { en: 'Plant Growth Responses', id: 'Gerak Tumbuh Tumbuhan' },
  description: {
    en: 'Repeat the experiments that revealed the first plant hormone. Light a seedling from one side, cut its tip, cap it, or push in a plate, and find out which part feels the light. Measure auxin with blocks of jelly, then lay a seedling flat and see why the shoot turns up and the root turns down.',
    id: 'Ulangi percobaan yang mengungkap hormon tumbuhan pertama. Sinari kecambah dari satu sisi, potong ujungnya, beri tudung, atau selipkan pelat, dan cari tahu bagian mana yang merasakan cahaya. Ukur auksin dengan balok agar, lalu rebahkan kecambah dan lihat mengapa batangnya berbelok ke atas dan akarnya ke bawah.',
  },
  topics: ['tropism', 'phototropism', 'gravitropism', 'auxin', 'plant hormones', 'growth'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
