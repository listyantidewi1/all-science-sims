export default {
  id: 'double-slit',
  subject: 'physics',
  title: { en: "Young's Double Slit", id: 'Celah Ganda Young' },
  description: {
    en: 'Shine light of one colour through two narrow slits and measure the distance between the bright fringes with two markers. Change the slits, the colour and the distance to the screen, and work out the wavelength of the light from your measurements.',
    id: 'Lewatkan cahaya satu warna melalui dua celah sempit, lalu ukur jarak antarpita terang dengan dua penanda. Ubah celah, warna, dan jarak layar, lalu hitung panjang gelombang cahaya dari hasil ukurmu.',
  },
  topics: ['light', 'interference', 'diffraction', 'wave optics'],
  grade: [11, 12],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
