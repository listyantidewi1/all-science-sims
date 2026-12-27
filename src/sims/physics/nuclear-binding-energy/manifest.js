export default {
  id: 'nuclear-binding-energy',
  subject: 'physics',
  title: { en: 'Fission and Fusion', id: 'Fisi dan Fusi' },
  description: {
    en: 'Put an atom on one scale and its separate parts on another, and find out that they do not weigh the same. Use the missing mass to calculate the energy that holds a nucleus together and the energy that fission and fusion release. Then push control rods into a small reactor until the reaction runs steadily.',
    id: 'Letakkan sebuah atom di satu timbangan dan bagian-bagiannya di timbangan lain, lalu temukan bahwa beratnya tidak sama. Gunakan massa yang hilang untuk menghitung energi yang mengikat inti serta energi yang dilepaskan fisi dan fusi. Lalu masukkan batang kendali ke reaktor kecil sampai reaksinya berjalan tetap.',
  },
  topics: ['nuclear physics', 'binding energy', 'fission', 'fusion', 'mass defect'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
