export default {
  id: 'gel-electrophoresis',
  subject: 'biology',
  title: { en: 'PCR and Gel Electrophoresis', id: 'PCR dan Elektroforesis Gel' },
  description: {
    en: 'Let pieces of DNA race through a gel, read them with a ruler and find their lengths from a ladder. Use an enzyme test to work out which alleles the members of a family have. Then copy DNA with PCR and find out how many molecules a single hair held.',
    id: 'Biarkan potongan DNA berlomba di dalam gel, baca dengan penggaris, dan tentukan panjangnya dari tangga. Pakai tes enzim untuk menentukan alel anggota sebuah keluarga. Lalu salin DNA dengan PCR dan cari tahu berapa molekul yang ada pada sehelai rambut.',
  },
  topics: ['biotechnology', 'PCR', 'electrophoresis', 'DNA profiling'],
  grade: [12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
