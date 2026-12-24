export default {
  id: 'compass-map',
  subject: 'earth-space',
  title: { en: 'Compass and Map', id: 'Kompas dan Peta' },
  description: {
    en: 'Adi stands in a village by the sea and holds a map and a compass. Turn the map until it fits the land around him. Lay the compass on the map and read in which direction the mosque, the market or the lighthouse lies. Take a ruler, measure how far it is, and walk Adi there, square by square. What happens when a magnet comes near the compass?',
    id: 'Adi berada di sebuah desa di tepi laut. Ia membawa peta dan kompas. Putar peta sampai cocok dengan keadaan di sekelilingnya. Letakkan kompas di atas peta dan baca ke arah mana letak masjid, pasar, atau mercusuar. Ambil penggaris, ukur jaraknya, lalu antar Adi ke sana, petak demi petak. Apa yang terjadi kalau ada magnet di dekat kompas?',
  },
  topics: ['maps', 'compass directions', 'position', 'navigation', 'scale'],
  grade: [3, 4, 5],
  hasLab: true,
  details: () => import('./details.js'),
  load: () => import('./sim.js'),
};
