// The letters, the secret texts and the letter counts of the Caesar cipher sim. No drawing here, so it can be tested alone.
export const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const mod = (n) => ((n % 26) + 26) % 26;

/** Moves every letter A–Z on by `key` places, round after Z. Everything else stays as it is. */
export const shift = (text, key) => text.replace(/[A-Za-z]/g, (c) => {
  const small = c > 'Z', from = small ? 97 : 65;
  return String.fromCharCode(mod(c.charCodeAt(0) - from + key) + from);
});

/** How often each of the 26 letters comes: [how many of A, of B, …]. */
export const count = (text) => {
  const n = new Array(26).fill(0);
  for (const c of text.toUpperCase()) { const i = ABC.indexOf(c); if (i >= 0) n[i]++; }
  return n;
};
export const top = (counts) => counts.indexOf(Math.max(...counts));

/**
 * Usual share of each letter in per cent, A to Z. Counted in the Learn texts of this website (375 sims):
 * 1.78 million letters in English, 1.99 million in Indonesian. Published lists differ from it by less than 2 per cent points.
 */
export const USUAL = {
  en: [8.4, 1.5, 3.3, 3.4, 12.6, 2, 2, 5.2, 6.8, 0.1, 0.6, 4.3, 2.6, 6.7, 7.2, 2.2, 0.2, 6.3, 7.4, 9.6, 2.7, 1.1, 1.7, 0.4, 1.6, 0.1],
  id: [18.7, 3, 0.7, 4, 8.3, 0.4, 4.1, 2.4, 7.7, 0.8, 4.6, 3.7, 4.4, 9.8, 1.7, 3.1, 0, 5.1, 4.7, 5.6, 4.9, 0.2, 0.3, 0.1, 1.7, 0.1],
};

/** The texts to crack. The last one of each language is short, and its letters are far from usual. */
export const TEXTS = {
  en1: { lang: 'en', key: 7, plain: 'The sea covers most of the Earth. Every year people discover new creatures in the deep water, where it is always dark.' },
  en2: { lang: 'en', key: 19, plain: 'Bees tell each other where to find flowers. They dance in the hive, and the dance shows the direction and the distance.' },
  en3: { lang: 'en', key: 12, plain: 'Trees help to keep a street cool. Their leaves give shade, and the water that evaporates from the leaves cools the air.' },
  en4: { lang: 'en', key: 22, plain: 'When the sun sets, the desert gets cold very quickly. The dry air and the clear sky let the heat of the ground escape.' },
  en5: { lang: 'en', key: 10, plain: 'Look for food on the moon.' },
  id1: { lang: 'id', key: 5, plain: 'Laut menutupi sebagian besar Bumi. Setiap tahun para ilmuwan menemukan hewan baru di laut dalam yang selalu gelap.' },
  id2: { lang: 'id', key: 17, plain: 'Lebah memberi tahu temannya di mana ada bunga. Caranya dengan menari di dalam sarang. Tarian itu menunjukkan arah dan jaraknya.' },
  id3: { lang: 'id', key: 11, plain: 'Pohon membuat jalan terasa sejuk. Daunnya memberi bayangan, dan uap air dari daun mendinginkan udara di sekitarnya.' },
  id4: { lang: 'id', key: 24, plain: 'Setelah matahari terbenam, suhu di gurun cepat turun. Udara kering dan langit cerah tidak dapat menahan panas dari tanah.' },
  id5: { lang: 'id', key: 14, plain: 'Buku itu untuk guru baru.' },
};
for (const t of Object.values(TEXTS)) t.secret = shift(t.plain.toUpperCase(), t.key);
