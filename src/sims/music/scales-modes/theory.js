// Scales, note names and measured gamelan tunings, without a picture. Tones are numbered like MIDI keys: 60 = C4, 69 = A4 = 440 Hz; 1 = a half step.
export const hz = (m) => 440 * 2 ** ((m - 69) / 12);
export const toneOf = (f) => 69 + 12 * Math.log2(f / 440);

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], NATURAL = [0, 2, 4, 5, 7, 9, 11];
export const SHARPS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
export const ROOTS = ['C', 'C♯ / D♭', 'D', 'D♯ / E♭', 'E', 'F', 'F♯ / G♭', 'G', 'G♯ / A♭', 'A', 'A♯ / B♭', 'B'];
export const isBlack = (m) => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);

const SOLFA = { en: ['do', 'di', 're', 'ri', 'mi', 'fa', 'fi', 'sol', 'si', 'la', 'li', 'ti'], id: ['do', 'di', 're', 'ri', 'mi', 'fa', 'fi', 'sol', 'sel', 'la', 'li', 'si'] };

/** at: half steps above the first note. from: where the first note stands in do re mi (0 = do, 9 = la). letters: which letter each note uses (0 = that of the first note). */
export const SCALES = {
  major: { name: { en: 'major', id: 'mayor' }, at: [0, 2, 4, 5, 7, 9, 11], from: 0, about: { en: 'Many children’s songs and national anthems use it. It is also called Ionian.', id: 'Banyak lagu anak dan lagu kebangsaan memakainya. Nama lainnya Ionian.' } },
  'natural-minor': { name: { en: 'natural minor', id: 'minor asli' }, at: [0, 2, 3, 5, 7, 8, 10], from: 9, about: { en: 'It is also called Aeolian.', id: 'Nama lainnya Aeolian.' } },
  'harmonic-minor': { name: { en: 'harmonic minor', id: 'minor harmonis' }, at: [0, 2, 3, 5, 7, 8, 11], from: 9, about: { en: 'The last note is a half step below the octave, so the melody is pulled home.', id: 'Nada terakhir berjarak setengah nada di bawah oktaf, sehingga melodi seperti ditarik pulang.' } },
  'melodic-minor': { name: { en: 'melodic minor, going up', id: 'minor melodis (naik)' }, at: [0, 2, 3, 5, 7, 9, 11], from: 9, about: { en: 'Going down, most music uses the notes of natural minor.', id: 'Saat turun, kebanyakan musik memakai nada minor asli.' } },
  dorian: { name: { en: 'Dorian', id: 'Dorian' }, at: [0, 2, 3, 5, 7, 9, 10], from: 2, about: { en: 'An old church mode, today often heard in folk music and jazz.', id: 'Mode gereja kuno yang kini sering terdengar dalam musik rakyat dan jazz.' } },
  phrygian: { name: { en: 'Phrygian', id: 'Phrygian' }, at: [0, 1, 3, 5, 7, 8, 10], from: 4, about: { en: 'It begins with a half step. Spanish flamenco uses scales close to it.', id: 'Dimulai dengan setengah nada. Flamenco Spanyol memakai tangga nada yang mirip.' } },
  lydian: { name: { en: 'Lydian', id: 'Lydian' }, at: [0, 2, 4, 6, 7, 9, 11], from: 5, about: { en: 'It begins with three whole steps. Film music likes it.', id: 'Dimulai dengan tiga langkah satu nada. Musik film sering memakainya.' } },
  mixolydian: { name: { en: 'Mixolydian', id: 'Mixolydian' }, at: [0, 2, 4, 5, 7, 9, 10], from: 7, about: { en: 'It is common in rock and folk music.', id: 'Sering dipakai dalam musik rock dan musik rakyat.' } },
  locrian: { name: { en: 'Locrian', id: 'Locrian' }, at: [0, 1, 3, 5, 6, 8, 10], from: 11, about: { en: 'It is rare. The fifth note is only 6 half steps above the first, not 7.', id: 'Jarang dipakai. Nada kelimanya hanya 6 kali setengah nada di atas nada pertama, bukan 7.' } },
  'pentatonic-major': { name: { en: 'major pentatonic', id: 'pentatonik mayor' }, at: [0, 2, 4, 7, 9], letters: [0, 1, 2, 4, 5], from: 0, about: { en: 'Five notes. Folk songs in many countries use it. School books also write slendro with it.', id: 'Lima nada. Lagu rakyat di banyak negara memakainya. Buku sekolah juga menuliskan slendro dengan cara ini.' } },
  'pentatonic-minor': { name: { en: 'minor pentatonic', id: 'pentatonik minor' }, at: [0, 3, 5, 7, 10], letters: [0, 2, 3, 4, 6], from: 9, about: { en: 'Five notes. Rock guitarists use it for solos.', id: 'Lima nada. Gitaris rock memakainya untuk solo.' } },
  blues: { name: { en: 'blues', id: 'blues' }, at: [0, 3, 5, 6, 7, 10], letters: [0, 2, 3, 4, 4, 6], from: 9, about: { en: 'Minor pentatonic with one more note, the blue note. Singers often bend it.', id: 'Pentatonik minor ditambah satu nada, yaitu blue note. Penyanyi sering menggeser tinggi nada ini sedikit.' } },
  'hungarian-minor': { name: { en: 'Hungarian minor', id: 'minor Hungaria' }, at: [0, 2, 3, 6, 7, 8, 11], from: 9, about: { en: 'Two of its steps are one and a half.', id: 'Dua langkahnya sebesar satu setengah nada.' } },
  'whole-tone': { name: { en: 'whole-tone', id: 'nada utuh' }, at: [0, 2, 4, 6, 8, 10], letters: [0, 1, 2, 3, 4, 5], from: 0, about: { en: 'All steps are equal, so no note sounds like home. Debussy used it.', id: 'Semua langkahnya sama, jadi tidak ada nada yang terasa seperti rumah. Debussy memakainya.' } },
  chromatic: { name: { en: 'chromatic', id: 'kromatik' }, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], letters: null, from: 0, about: { en: 'All twelve notes of the piano, one after the other.', id: 'Kedua belas nada piano, satu demi satu.' } },
};

/** Letter names, so that a scale of seven notes uses every letter once (F G A B♭, not F G A A♯). root: 0–11. */
export function names(root, at, letters = [0, 1, 2, 3, 4, 5, 6]) {
  if (!letters || letters.length !== at.length) return at.map((s) => SHARPS[(root + s) % 12]);
  let best = null;
  for (const first of isBlack(root) ? [NATURAL.indexOf(root - 1), NATURAL.indexOf(root + 1)] : [NATURAL.indexOf(root)]) {
    let cost = 0;
    const list = at.map((s, i) => {
      const l = (first + letters[i]) % 7, up = ((root + s - NATURAL[l] + 18) % 12) - 6;
      cost += Math.abs(up) > 1 ? 4 : Math.abs(up);
      return Math.abs(up) > 1 ? SHARPS[(root + s) % 12] : LETTERS[l] + (up > 0 ? '♯' : up < 0 ? '♭' : ''); // no double sharps: the plain name of the key
    });
    if (!best || cost < best.cost) best = { cost, list };
  }
  return best.list;
}
export const solfa = (scale, lang) => scale.at.map((s) => SOLFA[lang === 'id' ? 'id' : 'en'][(scale.from + s) % 12]);
/** The scale in the list with exactly these notes, or null. */
export const recognise = (at) => Object.keys(SCALES).find((k) => SCALES[k].at.join() === at.join()) ?? null;

// Measured gamelan bars. first: the bar that is taken as tone 1; count: tones in an octave. The high tone 1 of the pelog sets was not measured:
// a saron has seven bars, and the next one is on the smaller saron. It is drawn one octave (× 2) above tone 1.
export const GAMELAN = {
  slendro: {
    name: { en: 'slendro (saron)', id: 'slendro (saron)' }, short: { en: 'Slendro', id: 'Slendro' }, pic: 'saron9', wood: false,
    bars: [468, 544, 621, 714, 819, 937, 1089, 1240, 1427], labels: ['6', '1', '2', '3', '5', '6', '1', '2', '3'], octave: [-1, 0, 0, 0, 0, 0, 1, 1, 1], first: 1, count: 5,
    about: { en: 'Measured on two sarons of Balai Budaya Minomartani, Yogyakarta (Sanjaya and Mitrayana, UGM, 2014).', id: 'Diukur pada dua saron milik Balai Budaya Minomartani, Yogyakarta (Sanjaya dan Mitrayana, UGM, 2014).' },
  },
  'slendro-2': {
    name: { en: 'slendro (gambang)', id: 'slendro (gambang)' }, short: { en: 'Slendro', id: 'Slendro' }, pic: 'gambang', wood: true,
    bars: [482.8, 551.1, 627.5, 730.1, 848.7, 965.4, 1089.2, 1255.3], labels: ['6', '1', '2', '3', '5', '6', '1', '2'], octave: [-1, 0, 0, 0, 0, 0, 1, 1], first: 1, count: 5,
    about: { en: 'Eight of the 20 wooden bars of a gambang in Banyumas style, mean of two instruments (Aisah, Abdullatif and Hartono, Unsoed, 2022).', id: 'Delapan dari 20 bilah kayu gambang gaya Banyumas, rata-rata dua alat (Aisah, Abdullatif, dan Hartono, Unsoed, 2022).' },
  },
  pelog: {
    name: { en: 'pelog (saron barung)', id: 'pelog (saron barung)' }, short: { en: 'Pelog', id: 'Pelog' }, pic: 'saron7', wood: false,
    bars: [594, 637, 699, 794, 855, 936, 1024], labels: ['1', '2', '3', '4', '5', '6', '7'], octave: [0, 0, 0, 0, 0, 0, 0], first: 0, count: 7,
    about: { en: 'Measured on a saron barung, the middle size (Firdaus and Swastika, UNSIQ, 2018).', id: 'Diukur pada sebuah saron barung, yang berukuran sedang (Firdaus dan Swastika, UNSIQ, 2018).' },
  },
  'pelog-2': {
    name: { en: 'pelog (saron demung)', id: 'pelog (saron demung)' }, short: { en: 'Pelog', id: 'Pelog' }, pic: 'saron7', wood: false,
    bars: [289, 319, 336, 392, 429, 455, 505], labels: ['1', '2', '3', '4', '5', '6', '7'], octave: [0, 0, 0, 0, 0, 0, 0], first: 0, count: 7,
    about: { en: 'Measured on a saron demung, the largest size, to about 8 Hz (Mitrayana and Cytasari, 2014).', id: 'Diukur pada saron demung, yang terbesar, dengan ketelitian sekitar 8 Hz (Mitrayana dan Cytasari, 2014).' },
  },
};
/** The tones of one octave, tone 1 to high tone 1, as numbers of half steps like the piano keys. */
export function octaveOf(set) {
  const list = set.bars.slice(set.first, set.first + set.count + 1).map(toneOf);
  if (list.length === set.count) list.push(list[0] + 12);
  return list;
}

// Twinkle, Twinkle, Little Star, first two lines (the French tune “Ah! vous dirai-je, maman”, 18th century): [note of the scale, beats]
export const TUNE = [[1, 1], [1, 1], [5, 1], [5, 1], [6, 1], [6, 1], [5, 2], [4, 1], [4, 1], [3, 1], [3, 1], [2, 1], [2, 1], [1, 2]];
