// What each thing sends to each sense. `null` means that nothing reaches this sense. Words for the brain are short: they stand on small cards.
const t = (en, id) => ({ en, id });

export const ORGANS = [
  { id: 'eye', name: t('Eyes', 'Mata'), low: t('eyes', 'mata') },
  { id: 'ear', name: t('Ears', 'Telinga'), low: t('ears', 'telinga') },
  { id: 'nose', name: t('Nose', 'Hidung'), low: t('nose', 'hidung') },
  { id: 'tongue', name: t('Tongue', 'Lidah'), low: t('tongue', 'lidah') },
  { id: 'skin', name: t('Skin', 'Kulit'), low: t('skin', 'kulit') },
];

const GRAINS = t('dry, rough grains', 'butiran kering dan kasar');
const WHITE = t('tiny white grains', 'butiran putih yang kecil');

// `pic` is the place in things.webp (5 in a row). The order on the tray has nothing to do with the senses.
export const THINGS = [
  { id: 'mango', name: t('Mango', 'Mangga'), low: t('mango', 'mangga'), food: true,
    eye: t('green and yellow, oval', 'hijau dan kuning, bulat lonjong'), ear: null, nose: t('sweet smell of ripe fruit', 'wangi manis buah matang'), tongue: t('sweet', 'manis'), skin: t('smooth and firm, with a small stalk', 'halus dan padat, ada tangkai kecil') },
  { id: 'bell', name: t('Bell', 'Lonceng'), low: t('bell', 'lonceng'), food: false,
    eye: t('shiny, the colour of gold', 'mengilap, berwarna emas'), ear: t('ding, ding', 'ting, ting'), nose: null, tongue: null, skin: t('hard and cool, with a wooden handle', 'keras dan sejuk, ada gagang kayunya') },
  { id: 'salt', name: t('Salt', 'Garam'), low: t('salt', 'garam'), food: true, eye: WHITE, ear: null, nose: null, tongue: t('salty', 'asin'), skin: GRAINS },
  { id: 'jasmine', name: t('Jasmine', 'Melati'), low: t('jasmine', 'melati'), food: false,
    eye: t('white petals, green leaves', 'kelopak putih, daun hijau'), ear: null, nose: t('smell of flowers', 'wangi bunga'), tongue: null, skin: t('thin, soft petals', 'kelopak tipis dan lembut') },
  { id: 'coffee', name: t('Coffee', 'Kopi'), low: t('coffee', 'kopi'), food: true,
    eye: t('dark brown, in a white cup', 'cokelat tua, dalam cangkir putih'), ear: null, nose: t('strong, roasted smell', 'bau sangrai yang kuat'), tongue: t('bitter', 'pahit'), skin: t('smooth and warm, with a handle', 'halus dan hangat, ada pegangannya') },
  { id: 'feather', name: t('Feather', 'Bulu ayam'), low: t('feather', 'bulu ayam'), food: false,
    eye: t('white, long and thin', 'putih, panjang, dan tipis'), ear: null, nose: null, tongue: null, skin: t('very light, it tickles', 'sangat ringan, terasa geli') },
  { id: 'lime', name: t('Lime', 'Jeruk nipis'), low: t('lime', 'jeruk nipis'), food: true,
    eye: t('green peel, juicy inside', 'kulit hijau, isinya berair'), ear: null, nose: t('fresh, sharp smell', 'bau segar yang tajam'), tongue: t('sour', 'asam'), skin: t('firm and round, wet where it is cut', 'padat dan bulat, basah di bagian yang dipotong') },
  { id: 'ice', name: t('Ice', 'Es batu'), low: t('ice', 'es batu'), food: true,
    eye: t('clear like glass', 'bening seperti kaca'), ear: null, nose: null, tongue: null, skin: t('very cold, hard and wet', 'sangat dingin, keras, dan basah') },
  { id: 'cracker', name: t('Cracker', 'Kerupuk'), low: t('cracker', 'kerupuk'), food: true,
    eye: t('pale and wavy', 'berwarna pucat dan bergelombang'), ear: t('crunch, when it breaks', 'kriuk, saat patah'), nose: t('smell of something fried', 'bau gorengan'), tongue: t('salty and savoury', 'asin dan gurih'), skin: t('light, dry and wavy', 'ringan, kering, dan bergelombang') },
  { id: 'sugar', name: t('Sugar', 'Gula'), low: t('sugar', 'gula'), food: true, eye: WHITE, ear: null, nose: null, tongue: t('sweet', 'manis'), skin: GRAINS },
];

/** Why nothing reaches a sense. */
export function nothing(thing, organ) {
  if (organ === 'ear') return t('no sound', 'tidak ada bunyi');
  if (organ === 'nose') return t('no smell', 'tidak ada bau');
  if (organ === 'tongue') return thing.food ? t('no taste, only cold and wet', 'tidak ada rasa, hanya dingin dan basah') : t('not food: do not taste it', 'bukan makanan: jangan dicicipi');
  return t('nothing', 'tidak ada');
}

/**
 * The touch test. `gap`: from this distance on, an adult feels two points (mm, rounded averages after S. Weinstein, in:
 * D. R. Kenshalo, The Skin Senses, 1968). `nerves`: nerve fibres for touch in 1 cm × 1 cm of skin (G. Corniani and H. P. Saal,
 * Journal of Neurophysiology 124, 2020, table 1: fingertips, palm, face V1, arms).
 */
export const PLACES = [
  { id: 'fingertip', name: t('Fingertip', 'Ujung jari'), low: t('fingertip', 'ujung jari'), short: t('Fingertip', 'Jari'), gap: 3, nerves: 241 },
  { id: 'forearm', name: t('Forearm', 'Lengan bawah'), low: t('forearm', 'lengan bawah'), short: t('Forearm', 'Lengan'), gap: 35, nerves: 13 },
  { id: 'palm', name: t('Palm', 'Telapak tangan'), low: t('palm', 'telapak tangan'), short: t('Palm', 'Telapak'), gap: 10, nerves: 58 },
  { id: 'forehead', name: t('Forehead', 'Dahi'), low: t('forehead', 'dahi'), short: t('Forehead', 'Dahi'), gap: 15, nerves: 48 },
];
export const feelsTwo = (place, gap) => gap >= place.gap;

// What is inside each sense organ, in the order of the numbers in the picture: the way of the light, the sound, the smell …
export const PARTS = {
  eye: [
    [t('Pupil', 'Pupil'), t('A hole. Light goes in here.', 'Sebuah lubang. Cahaya masuk lewat sini.')],
    [t('Iris', 'Iris'), t('The coloured ring. It makes the pupil bigger or smaller.', 'Cincin berwarna. Iris membuat pupil membesar atau mengecil.')],
    [t('Lens', 'Lensa'), t('The clear front of the eye and the lens bend the light. The lens makes the picture sharp.', 'Bagian depan mata yang bening dan lensa membelokkan cahaya. Lensa membuat gambarnya tajam.')],
    [t('Retina', 'Retina'), t('It turns the light into messages.', 'Retina mengubah cahaya menjadi pesan.')],
    [t('Nerve', 'Saraf'), t('It carries the messages to the brain.', 'Saraf membawa pesan ke otak.')],
  ],
  ear: [
    [t('Outer ear', 'Daun telinga'), t('It catches the sound.', 'Daun telinga menangkap bunyi.')],
    [t('Ear canal', 'Liang telinga'), t('The sound goes in through this tube.', 'Bunyi masuk lewat saluran ini.')],
    [t('Eardrum', 'Gendang telinga'), t('A thin skin. Sound makes it shake.', 'Selaput tipis. Bunyi membuatnya bergetar.')],
    [t('Three small bones', 'Tiga tulang kecil'), t('They pass the shaking on.', 'Tulang ini meneruskan getaran.')],
    [t('Cochlea', 'Koklea'), t('Looks like a snail’s shell. It turns the shaking into messages.', 'Bentuknya seperti rumah siput. Koklea mengubah getaran menjadi pesan.')],
    [t('Nerve', 'Saraf'), t('It carries the messages to the brain.', 'Saraf membawa pesan ke otak.')],
  ],
  nose: [
    [t('Nostril', 'Lubang hidung'), t('Air with smells goes in here.', 'Udara yang membawa bau masuk lewat sini.')],
    [t('Way from the mouth', 'Jalan dari mulut'), t('When you chew, the smell of the food goes up into the nose here.', 'Saat kamu mengunyah, bau makanan naik ke hidung lewat sini.')],
    [t('Smell cells', 'Sel pembau'), t('High up in the nose. They notice the smells.', 'Letaknya di bagian atas rongga hidung. Sel ini mengenali bau.')],
    [t('Nerve', 'Saraf'), t('It carries the messages to the brain.', 'Saraf membawa pesan ke otak.')],
  ],
  tongue: [
    [t('Small bumps', 'Bintil kecil'), t('They cover the tongue. You can see them in a mirror. Some are pointed, some are round.', 'Bintil ini menutupi lidah. Kamu bisa melihatnya di cermin. Ada yang runcing, ada yang bulat.')],
    [t('Taste buds', 'Kuncup pengecap'), t('They sit in the round bumps. Each one can notice sweet, salty, sour, bitter and savoury.', 'Letaknya di bintil yang bulat. Setiap kuncup dapat mengenali manis, asin, asam, pahit, dan gurih.')],
    [t('Nerve', 'Saraf'), t('It carries the messages to the brain.', 'Saraf membawa pesan ke otak.')],
  ],
  skin: [
    [t('Outer layer', 'Lapisan luar'), t('It protects you. New skin grows from below all the time.', 'Lapisan ini melindungimu. Kulit baru terus tumbuh dari bawah.')],
    [t('Hair', 'Rambut'), t('A nerve around its root notices when the hair moves.', 'Saraf di sekitar akarnya merasakan saat rambut bergerak.')],
    [t('Nerve ends for touch', 'Ujung saraf peraba'), t('They notice touch and pressure.', 'Ujung saraf ini merasakan sentuhan dan tekanan.')],
    [t('Nerve ends for heat, cold and pain', 'Ujung saraf untuk panas, dingin, dan nyeri'), t('They reach almost to the outside.', 'Ujung saraf ini hampir sampai ke permukaan.')],
    [t('Sweat gland', 'Kelenjar keringat'), t('It makes sweat, which cools you.', 'Kelenjar ini membuat keringat yang mendinginkan tubuh.')],
    [t('Nerve', 'Saraf'), t('It carries the messages to the brain.', 'Saraf membawa pesan ke otak.')],
  ],
};
