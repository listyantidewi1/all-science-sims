export default {
  id: 'seasons',
  subject: 'earth-space',
  title: { en: 'Seasons & Axial Tilt', id: 'Musim & Kemiringan Sumbu' },
  description: {
    en: 'Move the Earth along its orbit and look at one place: how high does the Sun climb there at noon, how long is it light, and how much ground does one sunbeam have to light? Choose a city or any latitude, change the tilt of the axis, and find out what makes the seasons.',
    id: 'Gerakkan Bumi di orbitnya dan amati satu tempat: setinggi apa Matahari pada tengah hari di sana, berapa lama siangnya, dan seluas apa tanah yang harus diterangi satu berkas sinar? Pilih kota atau lintang mana pun, ubah kemiringan sumbu, dan cari tahu penyebab pergantian musim.',
  },
  details: () => import('./details.js'),
  topics: ['earth', 'orbit', 'climate', 'day length', 'latitude', 'summer', 'winter'],
  grade: [6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
