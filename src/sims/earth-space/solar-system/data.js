/**
 * diam: width at the equator in km; dist: mean distance from the Sun in million km (NASA Planetary Fact Sheet).
 * year: one lap measured against the stars, in Earth years (JPL, Planetary Physical Parameters).
 * show: size in the picture of the orbits, in pixels, not to scale. pic: place in planets.webp (pilot/solar-system/tools/pack.py).
 */
export const SUN = { id: 'sun', name: { en: 'Sun', id: 'Matahari' }, diam: 1391400, dist: 0, color: '#ffd24a',
  about: { en: 'A star of hot gas. It gives light and warmth to all the others.', id: 'Sebuah bintang dari gas panas. Matahari memberi cahaya dan panas kepada yang lain.' } };
export const PLANETS = [
  { id: 'mercury', name: { en: 'Mercury', id: 'Merkurius' }, diam: 4879, dist: 57.9, year: 0.2408467, show: 6, color: '#b9b4ac', pic: { x: 0, w: 220, h: 220 },
    about: { en: 'A ball of rock and iron with almost no air.', id: 'Bola batu dan besi, hampir tanpa udara.' } },
  { id: 'venus', name: { en: 'Venus', id: 'Venus' }, diam: 12104, dist: 108.2, year: 0.61519726, show: 9, color: '#e9d3a6', pic: { x: 224, w: 240, h: 240 },
    about: { en: 'Rock under thick clouds. It is the hottest planet.', id: 'Planet batu di bawah awan tebal. Venus adalah planet terpanas.' } },
  { id: 'earth', name: { en: 'Earth', id: 'Bumi' }, diam: 12756, dist: 149.6, year: 1, show: 9.5, color: '#5b93ff', pic: { x: 468, w: 260, h: 262 },
    about: { en: 'Rock, water and air. It is the only place where we know of life.', id: 'Batu, air, dan udara. Satu-satunya tempat yang kita tahu ada kehidupannya.' } },
  { id: 'mars', name: { en: 'Mars', id: 'Mars' }, diam: 6792, dist: 228, year: 1.8808476, show: 7, color: '#e0793f', pic: { x: 732, w: 220, h: 220 },
    about: { en: 'Cold and dry rock, covered with rusty dust.', id: 'Planet batu yang dingin dan kering, tertutup debu berkarat.' } },
  { id: 'jupiter', name: { en: 'Jupiter', id: 'Jupiter' }, diam: 142984, dist: 778.5, year: 11.862615, show: 16, color: '#dcae7c', pic: { x: 956, w: 360, h: 351 },
    about: { en: 'A gas giant without solid ground.', id: 'Raksasa gas tanpa permukaan padat.' } },
  { id: 'saturn', name: { en: 'Saturn', id: 'Saturnus' }, diam: 120536, dist: 1432, year: 29.447498, show: 11, color: '#e8d08c', pic: { x: 1320, w: 660, h: 270 }, ring: { wide: 2.284, x: 0.505, y: 0.482 },
    about: { en: 'A gas giant. Its rings are countless pieces of ice and rock.', id: 'Raksasa gas. Cincinnya terdiri dari kepingan es dan batu yang tak terhitung.' } },
  { id: 'uranus', name: { en: 'Uranus', id: 'Uranus' }, diam: 51118, dist: 2867, year: 84.016846, show: 11, color: '#9fe6e6', pic: { x: 1984, w: 230, h: 230 },
    about: { en: 'An ice giant. It lies on its side while it goes round the Sun.', id: 'Raksasa es. Uranus “tidur miring” ketika mengelilingi Matahari.' } },
  { id: 'neptune', name: { en: 'Neptune', id: 'Neptunus' }, diam: 49528, dist: 4515, year: 164.79132, show: 11, color: '#6f8dff', pic: { x: 2218, w: 230, h: 230 },
    about: { en: 'An ice giant with very strong winds.', id: 'Raksasa es dengan angin yang sangat kencang.' } },
  { id: 'pluto', name: { en: 'Pluto', id: 'Pluto' }, diam: 2376, dist: 5906.4, year: 247.92065, show: 5, color: '#cfae8c', pic: { x: 2452, w: 220, h: 221 }, dwarf: true,
    about: { en: 'A dwarf planet of ice and rock. Many other small bodies move in the same region.', id: 'Planet kerdil dari es dan batu. Banyak benda kecil lain bergerak di daerah yang sama.' } },
];
export const EARTH_DIST = 149.6; // million km
export const LIGHT = 0.299792 * 60; // million km that light travels in a minute
/** The source of each picture: shown under the picture. */
export const PICTURES = [
  ['PIA15162', 'NASA/JHUAPL/Carnegie Institution'], ['PIA23791', 'NASA/JPL-Caltech'], ['epic', 'NASA EPIC Team'], ['PIA00407', 'NASA/JPL/USGS'], ['PIA02873', 'NASA/JPL/University of Arizona'],
  ['PIA11141', 'NASA/JPL/Space Science Institute'], ['PIA18182', 'NASA/JPL-Caltech'], ['PIA01492', 'NASA/JPL'], ['PIA19857', 'NASA/JHUAPL/SwRI'],
];
