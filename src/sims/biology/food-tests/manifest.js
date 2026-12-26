export default {
  id: 'food-tests',
  subject: 'biology',
  title: { en: 'Food Nutrient Tests', id: 'Uji Kandungan Makanan' },
  description: {
    en: 'Test everyday foods and mystery snacks with four classic lab reagents: Lugol’s iodine (starch), Benedict’s + hot water bath (reducing sugars), Biuret (protein), and grease-spot paper (fat). See why Benedict’s needs heating!',
    id: 'Uji makanan sehari-hari dan sampel misteri dengan empat pereaksi lab klasik: Lugol/iodin (amilum), Benedict + pemanasan (glukosa), Biuret (protein), dan kertas buram (lemak). Amati mengapa uji Benedict memerlukan pemanasan!',
  },
  details: () => import('./details.js'),
  topics: ['nutrition', 'biochemistry', 'digestion', 'lab-tests'],
  grade: [7, 8, 9, 10],
  hasLab: true,
  load: () => import('./sim.js'),
};
