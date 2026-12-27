# Science and teaching roadmap

Approved by Dewi on 27 December 2026. Work in small, reviewable batches. Verify the branch head, read the last HANDOFF.md checkpoint and inspect current code before taking a row. Keep the historical CSV in review-2026-12-26 unchanged.

## Work in progress

| Phase | Evidence required | Next work |
|---|---|---|
| 1. Scientific and teaching review | Cite independent values, assumptions, invalid cases, quantities, units, accessibility and both language journeys. Check predictions against what the worksheet actually records. | 1D Collisions, Rotational Dynamics and Circular Motion have an initial tested pass. Follow the findings in the review folder. |
| 2. Complete the existing labs | Each needs its own quiz, feedback on misconceptions, at least one measured result, one new situation, and teacher notes with numerical answers or defensible criteria. | Baseline 181 lab-only lessons. 1D Collisions and Pressure and Depth now have both blocks. Continue with physics. |
| 3. Investigations | Decide which observations can be measured, compared, repeated and exported for each lesson. Preserve useful qualitative tasks where a number would be misleading. | 114 lessons lacked dedicated labs in the baseline. A general notebook alone does not close a lesson. |
| 4. Learning modes | Explore, Investigate and Challenge must use the same live simulation. Check keyboard, touch, switching without losing observations and local privacy. | Modes implemented. Recheck keyboard, touch and embed isolation on each change. Keep dedicated quiz counts separate. |
| 5. Visual and physical accuracy | Compare movement against the underlying equations and show any scale changes, reference frames and model limits. Check labels at 360 px, motion preferences and performance on devices. | Start with the physics pilot. Avoid decorative motion that implies a false cause. |
| 6. Independent review | Record revision, lesson, language, reviewer role, activity, evidence, finding, severity and retest. Mark unavailable checks pending. | Use the human review protocol in [the original review](review-2026-12-26/README.md). No outreach or student data collection without authorization. |

## Review rubric

Rate each item 0 (observed problem), 1 (partly meets) or 2 (meets with evidence). Leave unexamined items blank. Calculate a weighted score only for a fully reviewed lesson. A critical scientific error blocks sign-off regardless of score. Automated field counts are never ratings.

| Dimension | Weight | Check |
|---|---:|---|
| Scientific accuracy | 25 | Normal and extreme settings, assumptions, counterexample, units |
| Teaching effectiveness | 20 | Can a learner explain and transfer the result? |
| Experimental design | 15 | One change at a time, comparison, repeat or uncertainty where appropriate |
| Feedback | 10 | Can a wrong prediction be tested and revised? |
| Age fit | 10 | Vocabulary and mathematics suitable at the lowest listed grade |
| Access | 10 | Keyboard, phone, alternatives to sound and colour, reduced motion |
| Language | 10 | Equivalent EN and ID tasks, terminology and decimal punctuation |

Keep human observations anonymous. The owner decides what to merge or publish. Continue the existing plain JavaScript, Vite and browser-only workflow. No licensing or hosting changes.

## Review checkpoint

Counts updated after the Mirrors, Bernoulli, Diffraction, Photoelectric and Double Slit labs. Use the review reports as a historical baseline. The following counts come from the lesson files on this branch. A lab, quiz and teacher block can still contain an error. A notebook or Challenge question alone does not qualify as a dedicated lab or quiz.

| Subject | Lab, quiz and teacher notes | Lab needing quiz or notes | No dedicated lab |
|---|---:|---:|---:|
| Physics | 71 | 0 | 0 |
| Chemistry | 23 | 15 | 7 |
| Biology | 18 | 22 | 11 |
| Earth and space | 14 | 7 | 8 |
| Computer science | 7 | 18 | 15 |
| Data science | 3 | 12 | 9 |
| Social science | 1 | 6 | 13 |
| Mathematics | 22 | 13 | 16 |
| Finance | 2 | 8 | 8 |
| Engineering | 2 | 8 | 2 |
| Music | 3 | 2 | 7 |
| Climate | 3 | 6 | 5 |
| Psychology | 0 | 6 | 4 |
| Cognitive science | 1 | 5 | 4 |
| **Total** | **170** | **128** | **109** |

Rebuild the work list from the current checkout. Each row carries the path, grades, next structural task, coverage flags and question counts. The two languages currently have 1,249 Challenge questions each. Count parity does not establish translation quality.

```sh
node scripts/learning-queue.mjs > /tmp/learning-queue.csv
node scripts/learning-queue.mjs physics > /tmp/physics-queue.csv
node scripts/validate-learn.mjs src/sims/*/*/details.js
npm run build
AUDIT_MODES=1 node scripts/audit-phone.mjs > /tmp/learning-phones.jsonl
node scripts/audit-catalog.mjs /tmp/learning-phones.jsonl > /tmp/learning-catalog.csv
```

### Reproduce the teaching checks

- **Explore** starts with the existing controls. Change a value, switch to both other modes, then return and check the value. Embeds retain their existing layout.
- **Investigate** uses the actual lab where one exists. Keyboard users can move to prediction, steps, recording and explanation. Otherwise the notebook keeps two observations and a conclusion per activity in memory. Try two different activities and check that each retains its own text.
- **Challenge** uses the lesson's existing open questions. Whitespace alone should never unlock the sample answer. Compare a response, revise it, change questions and return. A sample is for self-assessment. No correctness score is inferred. Notebook and Challenge drafts expire on reload, navigation or a language change. Existing lab storage and export remain separate.
- **Pressure and Depth** asks whether both readings double. Check the surface row, then compare 0.50 and 1 m in fresh water. The gauge values are 4.90 and 9.80 kPa. The absolute values include 101.325 kPa before rounding. Jet B travels 1 m, farther than A or C. C has the shortest flight time. Check that the diver control reaches exactly 10 m, where sea water adds 100.94 kPa.
- **How AI Predicts the Next Word** distinguishes supplied scores from calculated probabilities. Compare relative frequencies at 10 and 20 draws. Change a setting and check that the tally restarts. To test a confident error, give “four” the highest score for a triangle and set Top-k to 1.
- **Seed dispersal** requires the dispersal view. At a height of 3 m, obtain two rows per method at winds of 0 and 6 m/s. Compare the change for each method. For fractions, check both 2/3 and 1/16. The first has repeating digits, the second terminates exactly.

### Next evidence to collect

1. Every physics lesson has a dedicated lab, a quiz and teacher notes. The labs of the other subjects without a quiz or teacher notes come next. Run `node scripts/learning-queue.mjs <subject>` for the list. Check the science before writing the quiz: most of the older lessons had an error in the model, the lab or the text, and many labs copied a formula into the table instead of a measurement.
2. After physics, give the labs of the other subjects quizzes and teacher notes. Then add investigations: the largest groups without a dedicated lab are Mathematics, Computer Science and Social Science.
3. Ask an independent teacher to try an unfamiliar transfer question in each language. Follow the [human review protocol](review-2026-12-26/README.md) for real phones, pupils, specialist review and consent. Keep the blood lesson's clinical sign-off, sound listening, tuning and school textbook checks open.
