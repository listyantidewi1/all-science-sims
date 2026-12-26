export default {
  id: 'solids-volume',
  subject: 'mathematics',
  title: { en: 'Surface Area, Volume & 3D Nets', id: 'Luas Permukaan, Volume & Jaring-Jaring 3D' },
  description: {
    en: 'Pick a solid: a cube, box, triangular prism, cylinder, sphere, square pyramid or cone. Spin the 3-D wireframe, inspect cube & box face/space diagonals (s√2 and s√3), unfold four distinct color-coded cube nets, and read volume and surface area step by step.',
    id: 'Pilih bangun ruang: kubus, balok, prisma segitiga, tabung, bola, limas persegi, atau kerucut. Putar rangka 3-D, amati diagonal bidang dan diagonal ruang (s√2 dan s√3), buka empat pola jaring-jaring kubus berkode warna, serta baca langkah perhitungan volume dan luas permukaan.',
  },
  topics: ['geometry', 'solids', 'volume', 'surface area', 'nets', 'diagonals'],
  grade: [5, 6, 7, 8, 9, 10, 11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
