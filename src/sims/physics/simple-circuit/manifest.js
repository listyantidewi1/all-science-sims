export default {
  id: 'simple-circuit',
  subject: 'physics',
  title: { en: 'Light the Bulb', id: 'Nyalakan Lampu' },
  description: {
    en: 'One loop of wire with batteries, a switch, bulbs and a gap for a thing of your choice. Close the switch and see what happens. One meter measures the current before the bulbs and another one after them. Put copper, wood, a pencil or something else into the gap, and change the number of batteries and bulbs. A circuit diagram shows the same loop in symbols.',
    id: 'Satu jalur kabel dengan baterai, sakelar, lampu, dan celah untuk benda pilihanmu. Tutup sakelar dan lihat apa yang terjadi. Meter 1 mengukur arus sebelum lampu, dan meter 2 mengukurnya sesudah lampu. Taruh tembaga, kayu, pensil, atau benda lain di celah, lalu ubah jumlah baterai dan lampu. Diagram rangkaian menunjukkan jalur yang sama dengan simbol.',
  },
  topics: ['electricity', 'circuits', 'conductors'],
  grade: [4, 5, 6],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
