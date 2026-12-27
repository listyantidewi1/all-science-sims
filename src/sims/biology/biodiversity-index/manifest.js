export default {
  id: 'biodiversity-index',
  subject: 'biology',
  title: { en: 'Biodiversity Index', id: 'Indeks Keanekaragaman Hayati' },
  description: {
    en: 'Count the plants in squares of a rainforest, an oil-palm plantation and a replanted hill. See how many squares it takes to find the species, why squares along the path mislead, and use Simpson’s and Shannon’s indices to test a company’s claim that its hill is as rich as the forest.',
    id: 'Hitung tumbuhan di petak-petak hutan hujan, kebun kelapa sawit, dan bukit yang ditanami kembali. Lihat berapa petak yang diperlukan untuk menemukan spesiesnya, mengapa petak di sepanjang jalan setapak menyesatkan, dan pakai indeks Simpson dan Shannon untuk menguji pernyataan perusahaan bahwa bukitnya sekaya hutan.',
  },
  topics: ['biodiversity', 'species richness', 'Simpson index', 'Shannon index', 'sampling', 'quadrat'],
  grade: [10],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
