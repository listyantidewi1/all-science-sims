export default {
  id: 'hydrocarbon-isomers',
  subject: 'chemistry',
  title: { en: 'Hydrocarbon Builder', id: 'Pembangun Hidrokarbon' },
  description: {
    en: 'Join carbon atoms in a row, hang CH₃ groups on them and make a bond double or triple. Each molecule shows its formula and the boiling point of the real substance, so you can tell a new isomer from the same molecule drawn differently. Find the name of an unlabelled bottle.',
    id: 'Sambungkan atom karbon menjadi barisan, gantungkan gugus CH₃, dan buat satu ikatan rangkap dua atau tiga. Setiap molekul menampilkan rumus dan titik didih zat sungguhannya, sehingga kamu bisa membedakan isomer baru dari molekul sama yang digambar berbeda. Temukan nama botol tanpa label.',
  },
  topics: ['organic-chemistry', 'hydrocarbons', 'isomers', 'nomenclature'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
