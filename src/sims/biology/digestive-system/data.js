// Texts and numbers of the food journey. Lengths in the picture are centimetres in a grown-up body: x to the right of the
// viewer (the left side of the person), y up, 0 = the notch above the breastbone.

/**
 * Time in each organ, in hours. Stomach, small and large intestine: the ranges that doctors call normal, measured with a
 * capsule that is swallowed (Lee, Erdogan and Rao 2014, J Neurogastroenterol Motil 20:265). Food pipe: 4 to 12 seconds.
 * "usual" is a round value inside the range. Chewing: one bite takes a minute at the most. ORGANS[].range: the same ranges.
 */
export const PACE = {
  usual: { mouth: 1 / 60, gullet: 6 / 3600, stomach: 3, small: 5, large: 20 },
  quick: { mouth: 1 / 60, gullet: 6 / 3600, stomach: 2, small: 2, large: 10 },
  slow: { mouth: 1 / 60, gullet: 6 / 3600, stomach: 5, small: 6, large: 59 },
};

/**
 * Water that goes through the food tube of a grown-up in one day, in glasses of 250 mL: 2 L in food and drink, 7 L in the
 * body's own juices, about 9 L together. The small intestine takes back about 7.5 L, the large intestine about 1.4 L, and
 * a little more than 0.1 L goes out (Brandis, Fluid Physiology, 3.5).
 */
export const WATER = { drink: 8, mouth: 6, stomach: 8, small: 14, backSmall: 30, backLarge: 5.5, out: 0.5 };
/** Of 100 parts of nutrients, so many go into the blood in the small intestine (StatPearls, Physiology, Small Bowel). */
export const NUTRIENTS = 95;

/** Seconds on the screen. */
export const SECONDS = { mouth: 5.5, gullet: 4.5, stomach: 9, small: 14, large: 11, out: 3 };

/** The way of the food, as places in the picture. */
export const WAY = {
  mouth: [[13.6, 7.6], [12.1, 7.9], [10.7, 8.3], [9.2, 8.6], [7.6, 8.6], [6.1, 8.7], [4.5, 8.8], [3.0, 8.4]],
  gullet: [[3.0, 8.4], [1.4, 6.2], [0.7, 3.5], [0.3, 0.7], [0.0, -2.2], [-0.1, -5.1], [-0.1, -7.9], [0.0, -10.8], [0.4, -13.7], [1.0, -16.4], [2.2, -19.0], [4.2, -21.0]],
  stomach: [[4.2, -21.0], [5.7, -22.1], [6.5, -24.0], [6.4, -25.8], [5.7, -27.7], [4.5, -29.1], [2.7, -30.1], [0.9, -30.4], [-1.0, -30.0], [-2.6, -29.0]],
  small: [[-2.6, -29.0], [-3.5, -28.6], [-4.5, -28.4], [-5.4, -28.8], [-6.2, -29.6], [-6.5, -30.6], [-6.6, -31.7], [-6.6, -32.8], [-6.5, -33.9], [-6.1, -34.9], [-5.4, -35.8], [-4.5, -36.4], [-3.5, -36.7], [-2.4, -36.7], [-1.3, -36.6], [-0.2, -36.5], [0.9, -36.3], [1.9, -36.2], [2.8, -36.6], [3.6, -37.2], [4.4, -37.9], [5.2, -38.3], [6.2, -38.3], [7.2, -38.3], [8.2, -38.6], [8.1, -39.4], [7.2, -39.9], [6.2, -40.2], [5.4, -40.3], [4.3, -40.4], [3.7, -39.9], [2.9, -39.2], [2.1, -38.6], [1.1, -38.3], [0.1, -38.3], [-0.9, -38.3], [-1.9, -38.4], [-3.0, -38.3], [-4.0, -38.3], [-4.8, -38.3], [-5.8, -38.4], [-6.8, -38.4], [-7.3, -38.7], [-7.2, -39.7], [-7.0, -40.6], [-6.4, -41.1], [-5.4, -40.8], [-4.6, -40.3], [-3.6, -40.3], [-2.7, -40.5], [-1.6, -40.4], [-0.7, -40.3], [0.3, -40.2], [1.3, -40.5], [2.1, -41.1], [2.7, -41.8], [3.7, -42.3], [4.7, -42.2], [5.8, -42.3], [6.4, -42.0], [7.2, -41.4], [8.1, -41.2], [8.2, -42.0], [7.9, -42.9], [7.5, -43.9], [6.9, -44.7], [6.2, -44.8], [5.4, -44.1], [4.6, -43.3], [3.6, -42.8], [2.5, -42.7], [1.5, -42.9], [0.9, -42.9], [0.2, -42.4], [-0.9, -42.4], [-1.4, -42.3], [-2.4, -42.2], [-3.4, -42.3], [-3.9, -42.3], [-4.9, -42.2], [-6.0, -42.3], [-6.6, -42.9], [-6.1, -43.5], [-5.1, -43.9], [-4.4, -44.7], [-4.1, -45.6], [-3.9, -46.7], [-3.5, -47.1], [-3.0, -46.2], [-2.7, -45.2], [-2.4, -44.4], [-1.4, -44.4], [-0.5, -44.5], [0.4, -45.0], [1.2, -45.0], [2.2, -44.8], [2.9, -44.6], [4.0, -44.7], [4.7, -45.3], [4.6, -46.4], [4.2, -47.4], [3.4, -48.2], [2.4, -48.4], [1.3, -48.1], [0.4, -47.6], [-0.6, -47.1], [-1.5, -47.4], [-2.0, -48.3], [-2.6, -49.0], [-3.7, -49.3], [-4.1, -49.7], [-3.4, -50.5], [-3.3, -51.2], [-4.3, -51.3], [-5.3, -51.3], [-6.4, -51.3], [-7.4, -51.1], [-7.8, -50.1], [-7.1, -49.4], [-6.3, -48.7], [-6.0, -47.7], [-5.8, -46.6], [-6.4, -45.8], [-7.4, -45.4]],
  large: [[-8.9, -46.6], [-9.5, -44.7], [-9.9, -42.7], [-10.3, -40.8], [-10.4, -38.8], [-10.5, -36.8], [-10.4, -34.7], [-9.9, -32.9], [-8.3, -32.6], [-6.9, -33.8], [-5.3, -35.0], [-3.5, -36.1], [-1.7, -36.7], [0.3, -37.0], [2.3, -36.8], [4.1, -36.1], [5.8, -34.9], [7.2, -33.4], [8.4, -31.9], [9.6, -30.3], [10.6, -28.8], [11.5, -29.8], [11.7, -31.9], [11.7, -33.9], [11.7, -35.9], [11.7, -37.9], [11.6, -39.9], [11.4, -42.0], [10.9, -43.9], [10.2, -45.7], [8.9, -47.3], [7.2, -48.2], [5.1, -48.2], [3.2, -47.8], [1.5, -48.5], [0.7, -50.2], [0.2, -52.1], [0.0, -54.2]],
  out: [[0, -54.2], [0, -57]],
};
export const DUODENUM = 0.154; // this share of the way through the small intestine is its first part

export const ORGANS = [
  {
    id: 'mouth', n: 1, tube: true, name: { en: 'Mouth', id: 'Mulut' }, at: [7.4, 8.9], tag: [14.2, 4.6],
    job: { en: 'The teeth cut and grind the food into small pieces. Spit (saliva) makes it wet and slippery and begins to break down starch, for example in rice.', id: 'Gigi memotong dan menggiling makanan menjadi potongan kecil. Air liur membuatnya basah dan licin, dan mulai memecah pati, misalnya pada nasi.' },
    time: { en: 'About 1 minute for one bite, if you chew well.', id: 'Kira-kira 1 menit untuk satu suap, kalau kamu mengunyah dengan baik.' },
  },
  {
    id: 'gullet', n: 2, tube: true, name: { en: 'Food pipe', id: 'Kerongkongan' }, at: [0, -5.5], tag: [5.4, -4.6],
    job: { en: 'The food pipe (oesophagus) squeezes the bite down. Its muscles close behind the bite and push it on, like a hand that empties a tube of toothpaste.', id: 'Kerongkongan mendorong makanan ke lambung. Ototnya menyempit di belakang makanan dan mendorongnya, seperti tangan yang memencet pasta gigi. Gerakan ini disebut gerak peristaltik.' },
    time: { en: 'About 6 seconds (between 4 and 12).', id: 'Kira-kira 6 detik (antara 4 dan 12 detik).' },
  },
  {
    id: 'stomach', n: 3, tube: true, name: { en: 'Stomach', id: 'Lambung' }, at: [7.0, -23.4], tag: [13.2, -16.6],
    job: { en: 'The strong walls of the stomach knead the food and mix it with stomach juice. The juice contains acid. It kills most germs and begins to break down protein, for example in egg and fish. The food becomes a thick soup.', id: 'Dinding lambung yang kuat meremas makanan dan mencampurnya dengan getah lambung. Getah ini mengandung asam. Getah lambung membunuh sebagian besar kuman dan mulai memecah protein, misalnya pada telur dan ikan. Makanan menjadi seperti bubur kental.' },
    range: [2, 5],
  },
  {
    id: 'small', n: 4, tube: true, name: { en: 'Small intestine', id: 'Usus halus' }, at: [7.4, -42.4], tag: [13.2, -46.6],
    job: { en: 'Juices from the liver, the gallbladder, the pancreas and the wall itself finish breaking down the food. Nutrients and water then go through the wall into the blood. The wall has millions of tiny fingers (villi), which give it a very large surface.', id: 'Getah dari hati, kantong empedu, pankreas, dan dinding usus sendiri menyelesaikan pemecahan makanan. Lalu sari makanan dan air menembus dinding usus dan masuk ke darah. Dinding usus punya jutaan jonjot kecil (vili), sehingga permukaannya sangat luas.' },
    range: [2, 6],
  },
  {
    id: 'large', n: 5, tube: true, name: { en: 'Large intestine', id: 'Usus besar' }, at: [-10.4, -41.6], tag: [-13.4, -45.4],
    job: { en: 'The large intestine takes water out of the leftovers until they are firm. Helpful bacteria live here and feed on the fibre. The last part, the rectum, keeps the stool until you go to the toilet. It leaves the body through the anus.', id: 'Usus besar menyerap air dari sisa makanan sampai sisa itu padat. Di sini hidup bakteri baik yang memakan serat. Bagian terakhirnya, rektum, menyimpan tinja sampai kamu pergi ke toilet. Tinja keluar lewat anus.' },
    range: [10, 59],
  },
  {
    id: 'liver', n: 6, tube: false, name: { en: 'Liver', id: 'Hati' }, at: [-9.2, -21.6], tag: [-13.4, -13.8],
    job: { en: 'The liver is a helper. It makes bile, a green juice that splits fat into tiny drops. Bile flows through a thin tube into the small intestine. The liver also stores nutrients that the blood brings from the intestine.', id: 'Hati adalah organ pembantu. Hati membuat empedu, getah hijau yang memecah lemak menjadi butiran kecil. Empedu mengalir lewat saluran tipis ke usus halus. Hati juga menyimpan sari makanan yang dibawa darah dari usus.' },
  },
  {
    id: 'gall', n: 7, tube: false, name: { en: 'Gallbladder', id: 'Kantong empedu' }, at: [-6.5, -29.9], tag: [-13.4, -31.4],
    job: { en: 'The gallbladder is a helper. This small bag keeps bile from the liver. When you eat, it squeezes the bile into the small intestine.', id: 'Kantong empedu adalah organ pembantu. Kantong kecil ini menyimpan empedu dari hati. Saat kamu makan, kantong ini memeras empedu ke usus halus.' },
  },
  {
    id: 'pancreas', n: 8, tube: false, name: { en: 'Pancreas', id: 'Pankreas' }, at: [0.8, -33.3], tag: [13.2, -33.4],
    job: { en: 'The pancreas is a helper. It lies behind the stomach and makes a juice that breaks down starch, protein and fat. The juice flows through a thin tube into the small intestine.', id: 'Pankreas adalah organ pembantu. Letaknya di belakang lambung. Pankreas membuat getah yang memecah pati, protein, dan lemak. Getah ini mengalir lewat saluran tipis ke usus halus.' },
  },
];
export const TUBE = ORGANS.filter((o) => o.tube).map((o) => o.id);
export const STAGES = [...TUBE, 'out'];
export const organ = (id) => ORGANS.find((o) => o.id === id);
