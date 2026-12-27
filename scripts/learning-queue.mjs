// Structural inventory only. Run with an optional subject slug, e.g.
// node scripts/learning-queue.mjs physics > physics.csv
import { SIMS } from '../src/catalog/index.js';

const subject = process.argv[2];
const sims = SIMS.filter(s => !subject || s.subject === subject);
if (!sims.length) throw new Error('Unknown subject: ' + subject);

const rows = [];
for (const sim of sims) {
  const { learn } = (await sim.details()).default;
  const quiz = ['en', 'id'].every(lang => learn.quiz?.[lang]?.length >= 3);
  const teacher = ['en', 'id'].every(lang => !!learn.teacher?.[lang]);
  const action = !sim.hasLab ? 'design investigation'
    : !quiz && !teacher ? 'write quiz and teacher notes'
    : !quiz ? 'write quiz' : !teacher ? 'write teacher notes' : 'check evidence';
  rows.push({
    path: sim.subject + '/' + sim.id, grades: sim.grade.join(' '), action,
    lab: !!sim.hasLab, quiz, teacher,
    questionsEN: learn.questions.en.length, questionsID: learn.questions.id.length,
  });
}
console.log(Object.keys(rows[0]).join(','));
for (const row of rows) console.log(Object.values(row).join(','));
