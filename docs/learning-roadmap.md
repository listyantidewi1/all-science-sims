# Science and teaching roadmap

Approved by Dewi on 27 December 2026. Work in small, reviewable batches. Verify the branch head, read the last HANDOFF.md checkpoint and inspect current code before taking a row. Keep the historical CSV in review-2026-12-26 unchanged.

## Work in progress

| Phase | Evidence required | Next work |
|---|---|---|
| 1. Scientific and teaching review | Cite independent values, assumptions, invalid cases, quantities, units, accessibility and both language journeys. Check predictions against what the worksheet actually records. | 1D Collisions, Rotational Dynamics and Circular Motion have an initial tested pass. Follow the findings in the review folder. |
| 2. Complete the existing labs | Each needs its own quiz, feedback on misconceptions, at least one measured result, one new situation, and teacher notes with numerical answers or defensible criteria. | Physics, chemistry, biology and Earth and space now have both teaching blocks in every existing lab. Continue with computer science. |
| 3. Investigations | Decide which observations can be measured, compared, repeated and exported for each lesson. Preserve useful qualitative tasks where a number would be misleading. | 114 lessons lacked dedicated labs in the baseline. A general notebook alone does not close a lesson. |
| 4. Learning modes | Explore, Investigate and Challenge must use the same live simulation. Check keyboard, touch, switching without losing observations and local privacy. | Modes implemented. Recheck keyboard, touch and embed isolation on each change. Keep dedicated quiz counts separate. |
| 5. Visual and physical accuracy | Compare movement against the underlying equations and show any scale changes, reference frames and model limits. Check labels at 360 px, motion preferences and performance on devices. | Review the [four visual pilots](visual-standard.md) and the [catalogue screening](visual-triage.csv). Check the first-frame warnings in context before changing further lessons. |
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

Counts updated after biology batch 6 and Earth and space batch 2 on 28 December 2026. Use the review reports as a historical baseline. The following counts come from the lesson files on this branch. A lab, quiz and teacher block can still contain an error. A notebook or Challenge question alone does not qualify as a dedicated lab or quiz.

| Subject | Lab, quiz and teacher notes | Lab needing quiz or notes | No dedicated lab |
|---|---:|---:|---:|
| Physics | 71 | 0 | 0 |
| Chemistry | 38 | 0 | 7 |
| Biology | 40 | 0 | 11 |
| Earth and space | 21 | 0 | 8 |
| Computer science | 11 | 14 | 15 |
| Data science | 3 | 12 | 9 |
| Social science | 1 | 6 | 13 |
| Mathematics | 22 | 13 | 16 |
| Finance | 2 | 8 | 8 |
| Engineering | 2 | 8 | 2 |
| Music | 3 | 2 | 7 |
| Climate | 3 | 6 | 5 |
| Psychology | 0 | 6 | 4 |
| Cognitive science | 1 | 5 | 4 |
| **Total** | **218** | **80** | **109** |

Rebuild the work list from the current checkout. Each row carries the path, grades, next structural task, coverage flags and question counts. The two languages currently have 1,249 Challenge questions each. Count parity does not establish translation quality.

```sh
node scripts/learning-queue.mjs > /tmp/learning-queue.csv
node scripts/learning-queue.mjs computer-science > /tmp/computer-science-queue.csv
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

### Biology batch 6

The four previously held labs now have bilingual measurement tasks, an unknown to infer, diagnostic feedback and worked teacher notes. The following checks use fictional examples. The numeric values are model outputs, with no intended clinical application.

| Lesson | Reproducible observation | Interpretation to check |
|---|---|---|
| Immune Response | On day 2, previous A gives a total of 6 and a rise of 4. Previous B gives 0. | A matching vaccination and prior A cannot be distinguished from these curves. No illness outcome follows from an antibody reading alone. |
| Menstrual Cycle | Compare the LH peak on days 13.5 and 17.5 in the two windows. Compare the shorter example on day 28 with and without implantation. | Hormones have separate scales. The timing is chosen for each example. |
| Blood Sugar Control | With 30 g at rest, compare the usual and reduced responses at minutes 15, 28 and 180. | The model accounts for the input through gut, pool, liver store and use. It cannot advise treatment. |
| Reflex Arc | Compare knee reflexes at 80 and 40 m/s in both directions, then switch to the hand. | The spinal delays remain fixed. The hand changes distance and relay count together. Use only the onscreen stimulus. |

### Earth and space batch 2

| Lesson | Reproducible observation | Interpretation to check |
|---|---|---|
| Earth, Moon and Sun | Choose June and Moon angle 0°. Rotate the node line from 0° to 90°. Lunar latitude changes from 0° to about −5.1°. | Phase alone cannot establish an eclipse. The alignment test compares centres and omits disc sizes and shadow paths. |
| Stellar Parallax | For X at +20 mas/year, months 0, 6 and 12 give +40, −30 and +60 mas. Compare the middle reading to the mean of the endpoints. | Half the corrected separation gives 40 mas, hence 25 pc. The correction assumes steady drift and the chosen viewing direction. |
| Hohmann Transfer Orbit | Match X to the trip from 1 to 3 AU using 516.55 days and 36.48 km/s just after departure. Check low Earth orbit to GEO separately at 5.28 hours. | Identify the central body and units. Add the magnitudes of the two changes in speed. No rendezvous or planetary capture is modelled. |

### Next evidence to collect

1. Check the active branches and run `node scripts/learning-queue.mjs computer-science`. The first two grade 7 labs in this queue are Flowchart Runner and Pixels and Colour. Start with the lowest grades. Keep each batch small. Verify actual measurements and model limits before writing questions.
2. After the remaining 80 labs, add investigations for the 109 lessons without one. Mathematics, computer science and social science have the largest gaps. Biology still needs 11 investigations.
3. Ask an independent teacher to try an unfamiliar transfer question in each language. Follow the [human review protocol](review-2026-12-26/README.md) for real phones, pupils, specialist review and consent. Keep the blood lesson's clinical sign-off, sound listening, tuning and school textbook checks open.
