export default {
  id: 'capacitor',
  subject: 'physics',
  title: { en: 'Parallel-Plate Capacitor', id: 'Kapasitor Keping Sejajar' },
  description: {
    en: 'Charge two metal plates with a battery and measure how much charge they hold. Change the area, the gap and the material between them, or take the battery off first and see what stays the same. Then charge the plates through a resistor and measure how long it takes.',
    id: 'Isi dua keping logam dengan baterai dan ukur berapa banyak muatan yang ditampungnya. Ubah luas, celah, dan bahan di antaranya, atau lepas dahulu baterainya dan lihat apa yang tetap sama. Lalu isi keping lewat resistor dan ukur berapa lama waktunya.',
  },
  topics: ['capacitance', 'dielectric', 'electric field', 'RC circuit', 'energy storage'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
