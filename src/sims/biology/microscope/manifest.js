export default {
  id: 'microscope',
  subject: 'biology',
  title: { en: 'Microscope Simulator', id: 'Simulator Mikroskop' },
  description: {
    en: 'Look at real photographs through a virtual compound microscope. Choose from 23 slides — plants and mitosis (onion skin, root-tip mitosis, dicot and monocot stems and roots, leaf, stomata, woody rings), animal cells and tissues (blood, cheek, skeletal/cardiac/smooth muscle, compact bone, cartilage, ciliated trachea, motor neuron, fat), and microorganisms (Paramecium, pond water, Gram-stained bacteria). Everything has its true size, so you can measure cells with the ruler.',
    id: 'Amati foto sungguhan melalui mikroskop majemuk virtual. Pilih dari 23 preparat — tumbuhan dan mitosis (epidermis bawang, mitosis ujung akar, batang dan akar dikotil maupun monokotil, daun, stomata, lingkaran tahun kayu), sel dan jaringan hewan (darah, sel pipi, otot rangka/jantung/polos, tulang kompak, tulang rawan, epitel bersilia trakea, neuron motorik, jaringan lemak), serta mikroorganisme (Paramecium, air kolam, bakteri pewarnaan Gram). Semuanya berukuran sebenarnya, jadi kamu bisa mengukur sel dengan penggaris.',
  },
  details: () => import('./details.js'),
  topics: ['cell-biology', 'lab-skills'],
  grade: [5, 6, 7, 8, 9],
  hasLab: true,
  load: () => import('./sim.js'),
};
