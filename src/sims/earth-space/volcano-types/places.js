// The six real volcanoes: names, what kind they are, and what to say about them.
// `low` is the lowest and `top` the highest point of the line over the volcano (m above the sea); the dashed line lies halfway.
import { PROFILES } from './profiles.js';

const PICTURES = {
  merapi: new URL('./merapi.webp', import.meta.url).href,
  mauna: new URL('./mauna.webp', import.meta.url).href,
  toba: new URL('./toba.webp', import.meta.url).href,
  paricutin: new URL('./paricutin.webp', import.meta.url).href,
  tambora: new URL('./tambora.webp', import.meta.url).href,
  anak: new URL('./anak.webp', import.meta.url).href,
};
export const PICTURE_SHAPE = 960 / 428;

// Not in the order of size or steepness, because the lab asks for that.
export const PLACES = [
  {
    id: 'merapi', bar: 2000, start: [-8200, -4600],
    name: 'Merapi', where: { en: 'Java, Indonesia', id: 'Jawa, Indonesia' },
    type: { en: 'Stratovolcano', id: 'Gunung api strato' },
    about: {
      en: 'Layers of ash, stones and lava lie on top of each other. The magma is sticky. A lump of lava, called a dome, often grows at the top. When it breaks off, a glowing cloud of hot ash and gas races down the side. The pale top is bare rock and ash, not snow. The mountain behind it is Merbabu.',
      id: 'Lapisan abu, batu, dan lava bertumpuk bergantian. Magmanya kental. Gumpalan lava yang disebut kubah lava sering tumbuh di puncak. Saat kubah itu runtuh, awan panas dari abu dan gas meluncur menuruni lereng. Puncaknya yang pucat adalah batu dan abu, bukan salju. Gunung di belakangnya adalah Merbabu.',
    },
  },
  {
    id: 'mauna', bar: 10000, start: [-32500, -20500], sea: true,
    name: 'Mauna Loa', where: { en: 'Hawaii, USA', id: 'Hawaii, Amerika Serikat' },
    type: { en: 'Shield volcano', id: 'Gunung api perisai' },
    about: {
      en: 'Thin flows of runny lava, one over the other, built this mountain. The dark stripes are young lava. You see only the part above the sea. It goes on far down to the sea floor.',
      id: 'Gunung ini terbentuk dari aliran lava encer yang tipis dan bertumpuk-tumpuk. Garis-garis gelap adalah lava yang masih muda. Yang terlihat hanya bagian di atas laut. Gunung ini masih berlanjut jauh sampai ke dasar laut.',
    },
  },
  {
    id: 'toba', bar: 10000, start: [-33000, -26000], lake: 900,
    name: 'Toba', where: { en: 'Sumatra, Indonesia', id: 'Sumatra, Indonesia' },
    type: { en: 'Caldera with a lake', id: 'Kaldera berisi danau' },
    about: {
      en: 'About 74,000 years ago a gigantic eruption emptied the magma chamber, and the ground above it sank. Water filled the hole. The island in the lake, Samosir, was pushed up later. The side view shows only the surface of the water. The lake is up to about 500 m deep.',
      id: 'Sekitar 74.000 tahun lalu letusan raksasa mengosongkan dapur magma, lalu tanah di atasnya ambles. Air mengisi cekungan itu. Pulau di tengah danau, Samosir, terangkat kemudian. Tampak samping hanya menunjukkan permukaan air. Danaunya sampai sekitar 500 m dalamnya.',
    },
  },
  {
    id: 'paricutin', bar: 200, start: [-850, -600],
    name: 'Paricutín', where: { en: 'Mexico', id: 'Meksiko' },
    type: { en: 'Cinder cone', id: 'Kerucut sinder' },
    about: {
      en: 'It began in a maize field in 1943 and stopped in 1952. Drops of lava cooled in the air and fell back around the opening as loose stones, called cinders. The dark ground around the cone is its lava.',
      id: 'Gunung ini muncul di ladang jagung pada 1943 dan berhenti meletus pada 1952. Percikan lava mendingin di udara, lalu jatuh di sekitar lubangnya sebagai batu lepas yang disebut sinder. Tanah gelap di sekitar kerucut adalah lavanya.',
    },
  },
  {
    id: 'tambora', bar: 5000, start: [-24000, -17000], sea: true,
    name: 'Tambora', where: { en: 'Sumbawa, Indonesia', id: 'Sumbawa, Indonesia' },
    type: { en: 'Stratovolcano with a caldera', id: 'Gunung api strato dengan kaldera' },
    about: {
      en: 'Until 1815 this was a higher cone. Then came the largest eruption that people have written about. The magma chamber emptied, and the top of the mountain fell in.',
      id: 'Sampai 1815 gunung ini berupa kerucut yang lebih tinggi. Lalu terjadi letusan terbesar yang pernah dicatat manusia. Dapur magmanya kosong, dan puncak gunung runtuh ke dalam.',
    },
  },
  {
    id: 'anak', bar: 200, start: [-820, -560], sea: true,
    name: 'Anak Krakatau', where: { en: 'Sunda Strait, Indonesia', id: 'Selat Sunda, Indonesia' },
    type: { en: 'Young cone in an old caldera', id: 'Kerucut muda di kaldera tua' },
    about: {
      en: 'It rose from the sea in the caldera of Krakatau around 1930. Cinders, ash and lava built it. You see it as it was in the years 2000 and 2001. In December 2018 one side slid into the sea, and the wave killed hundreds of people.',
      id: 'Gunung ini muncul dari laut di kaldera Krakatau sekitar 1930. Sinder, abu, dan lava membentuknya. Yang terlihat adalah keadaannya pada tahun 2000 dan 2001. Pada Desember 2018 satu sisinya longsor ke laut, dan tsunaminya menewaskan ratusan orang.',
    },
  },
].map((p) => {
  const { from, to, z, at } = PROFILES[p.id];
  return { ...p, picture: PICTURES[p.id], from, to, z, at, low: Math.min(...z), top: Math.max(...z) };
});

export const placeOf = (id) => PLACES.find((p) => p.id === id);

/** Height above the sea (m) at `s` metres from the middle of the line. */
export function heightAt(p, s) {
  const k = Math.max(0, Math.min(1, (s - p.from) / (p.to - p.from))) * (p.z.length - 1), i = Math.min(p.z.length - 2, Math.floor(k));
  return p.z[i] + (p.z[i + 1] - p.z[i]) * (k - i);
}

/** The same place in the picture of the volcano, in parts of its width and height. */
export function inPicture(p, s) {
  const k = Math.max(0, Math.min(1, (s - p.from) / (p.to - p.from))) * (p.at.length - 1), i = Math.min(p.at.length - 2, Math.floor(k)), f = k - i;
  return [0, 1].map((c) => p.at[i][c] + (p.at[i + 1][c] - p.at[i][c]) * f);
}

/** What two posts at `a` and `b` say: metres up, metres along, and the slope in degrees. */
export function measure(p, a, b) {
  const up = Math.abs(Math.round(heightAt(p, a)) - Math.round(heightAt(p, b))), along = Math.abs(Math.round(a) - Math.round(b));
  return { up, along, slope: along ? (Math.atan2(up, along) * 180) / Math.PI : 0 };
}
