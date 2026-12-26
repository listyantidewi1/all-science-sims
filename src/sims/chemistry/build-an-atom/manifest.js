export default {
  id: 'build-an-atom',
  subject: 'chemistry',
  title: { en: 'Build an Atom', id: 'Rakit Atom' },
  description: {
    en: 'Add or remove protons, neutrons, and electrons to construct atoms, ions, and isotopes from Hydrogen to Neon. Watch the periodic-table element, mass number, net charge, Bohr shells, and nuclear stability respond instantly.',
    id: 'Tambahkan atau kurangi proton, neutron, dan elektron untuk merakit atom, ion, dan isotop dari Hidrogen hingga Neon. Amati unsur pada tabel periodik, nomor massa, muatan bersih, kulit Bohr, dan kestabilan inti berubah seketika.',
  },
  details: () => import('./details.js'),
  topics: ['atoms', 'ions', 'isotopes', 'periodic-table'],
  grade: [6, 7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
