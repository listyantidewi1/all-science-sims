# What has been checked, 27 December 2026

**The catalog has been screened. Independent teaching review of every lesson is still open.** The three reports below are AI reviews of the earlier 396-sim catalog at `a083d8d`. The [407-row inventory](catalog-2026-12-27.csv) uses `6be8780` plus this branch's blood lesson correction. No student sessions, physical devices or clinical endorsement are represented here.

| Evidence | What it establishes | What still needs work |
|---|---|---|
| [Teaching](teaching.md) | One lesson per subject, 14 subjects. Examines goals, predictions, observations and feedback. | Check the remaining lessons and retest findings against current code. |
| [Inclusion](inclusion.md) | 16 sims across 14 subjects in both languages. All 28 sampled sliders responded to arrow keys. Seven sampled Indonesian stages retained substantial English. | Repeat 12 Record attempts after completing the required trials. Check language, screen reader access and touch on real phones. |
| [Blood lesson](transfusion.md) | The original lesson conflated a model prediction with visible clumping. This branch revises both languages and tests 64 ordered pairs, 11 marker patterns and two localized user journeys. | Obtain a transfusion specialist's review of the revised lesson and a bilingual educator's review of its wording. |

## Follow-up on the review branch

The reports and CSV above preserve the initial findings. The following corrections came later. Run `npm test -- tests/learning-evidence.spec.js` to exercise the interactive cases in both languages at 360 px. The Box Plot quiz test checks the explanation against a computed example. The textbook comparison remains open.

| Lesson | What to check on the revised branch |
|---|---|
| Digit Span | The list and direction lock until recall. Submit a full answer once. Compare the two direction totals. |
| Stroop | Change mode before answering. Start a new block. Incorrect answers count toward the error rate and are excluded from the mean time. |
| Natural Indicators | Compare the mystery with known liquids. Check that Record, reloading and the CSV keep the mystery classification blank. |
| Supply and Demand | At a = 30 and c = 60, no positive trade exists. With the default curves and ceiling 30, demand is 70, supply is 25 and the gap is 45. |
| 2D Collisions | Stop before contact. The outgoing components should appear only from 50% onward. Compare vertical momenta with unequal masses. |
| Beat Frequencies | Compare 217, 220 and 223 Hz with the first tone at 220 Hz. Unison has no beat period. Listening checks remain open. |
| Radioactive Decay | Record the initial sample, then step one half-life at a time. Compare observed counts with expectations across repeated runs. |
| Linear Regression | Enter the five lab points by keyboard. Check slope 1.5, intercept 0.3 and SSR 0.30. Equal x values do not identify one slope. |
| Box Plot | With 2, 3, 3, 3 and 8 the median is 3. Exactly one observation is strictly above it. |
| Earthquake Waves | Compare the initial station A gap of 28 s with the displayed 225 km. The 224 km estimate uses rounded seconds. |

Separate worksheet keys keep older records out of revised tasks where columns or the interpretation changed. Existing local records were left in place. No human evaluation is implied by passing these checks.

## Reading the inventory

- All 407 paths appeared in the expected curriculum sections for their grade lists. All supplied objectives, at least three Try This activities and two misconception pairs in each language. This checks structure only. It cannot certify accuracy or grade suitability.
- 112 had at least three quiz items in both languages. 112 had both teacher blocks. 293 had a lab panel in both languages. This matched every manifest. Filter the corresponding column for false to see the gaps.
- All 814 pages mounted in Chromium at 360 × 740 with touch emulation and reduced motion. No initial error banners or document overflow above 1 px. The scan does not check later interaction states, canvas text clipping, audio or physical touch.
- In either language, 48 sims had at least one pair of control centres less than 40 CSS px apart (47 per language). Seven had an empty control label by a simple DOM check. Two canvases initially lacked a detected label, and their code sets labels later. Check the accessibility tree after drawing. These are screening flags only.
- 109 sims showed identical initial lists of two or more control labels in English and Indonesian. Symbols, proper names and shared terms can be correct. Different lists can also hide untranslated controls. Review both the lesson and its lab. The scanner excludes controls inside the lab panel and hidden handle alternatives.

## Repeat the checks

Run from the repository root with dependencies and Playwright Chromium installed. An existing browser executable can be selected with PW_CHROMIUM_PATH.

```sh
npm run build
node scripts/validate-learn.mjs src/sims/*/*/details.js
node scripts/audit-phone.mjs > /tmp/phone.jsonl
node scripts/audit-catalog.mjs /tmp/phone.jsonl > /tmp/catalog.csv
npm test -- tests/red-cells.spec.js tests/chem-bio-labs.spec.js
```

Use a fresh scan for each revision. The inventory rejects missing, duplicate and failed routes. Keep new observations separate from the dated snapshot.

## Next review sessions

1. **Subject teachers** — verify the follow-up cases above. Then work by subject using the inventory. For each lesson in both languages, identify a prediction, change one variable, cite an observation that tests the prediction, try a wrong answer and test transfer to a new example. Record evidence against [the sim standard](../sim-standard.md) and any missing opportunities.
2. **Medical reviewer** — inspect both lesson modes, figure, worksheet, quiz explanations and teacher notes on the same revision. Check the scope of the red-cell model, the distinction between virtual observations and predictions, and whether the teaching text could imply a real-world safety decision. Record the reviewer's role, date, revision, concerns and disposition. Leave open until a qualified reviewer responds.
3. **Physical devices** — try a small Android phone and iPhone in both languages. Check portrait and landscape, browser zoom, external keyboard, screen reader, reduced motion, taps, dragging, pausing, recording and resetting. Capture device, OS, browser, build and reproduction steps. Include sound checks and note any delay or label clipping.
4. **Pupil sessions** — with school permission, let a learner predict, explore and explain without prompting. Try Floating and Sinking for primary and Circular Motion for secondary. Ask what evidence changed their mind and what they would expect in a new case. Record only anonymous observations, help needed and misconceptions. Keep names, images and recordings out of the repository.

For each follow-up, log the date, revision, route, language, reviewer role, task, observation, severity, next action and retest result. Mark unattempted items as pending. A script passing cannot close a human review.
