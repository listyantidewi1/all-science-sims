export default {
  id: 'ai-next-word',
  subject: 'computer-science',
  title: { en: 'How AI Predicts the Next Word', id: 'Cara Kerja AI: Memprediksi Kata Berikutnya' },
  description: {
    en: 'Explore how language models use context attention, logits, softmax temperature, and top-k filtering to predict the next token. Drag logit bars, sample outcomes, and measure entropy.',
    id: 'Jelajahi cara model bahasa memakai perhatian konteks (attention), logit, suhu softmax, dan filter top-k untuk memprediksi kata berikutnya. Geser batang logit, ambil sampel kata, dan ukur entropinya.',
  },
  details: () => import('./details.js'),
  hasLab: true,
  topics: ['ai', 'probability', 'algorithms'],
  grade: [9, 10, 11, 12],
  load: () => import('./sim.js'),
};
