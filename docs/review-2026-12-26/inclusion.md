## Bilingual and accessibility review

Checked the production build from `a083d8d` on 26 December 2026. This purposive sample covers 16 sims across 14 subjects, including all three PR #12 translations. The results describe these interactions only. They do not estimate the proportion of the whole catalogue affected.

### Highest-priority learning barriers

1. **Radioactive Decay** (`src/sims/chemistry/radioactive-decay/sim.js`, animation loop around lines 178–225). With reduced motion requested, the clock started immediately. After changing the initial count to 210, pressing Enter on Record produced 209 atoms at a displayed 0,0 s in one run. The count continued falling over the next second. The lab asks for readings at 0, 4, 8, 12 and 16 seconds, yet offers no pause. Students cannot reliably collect the initial condition or compare the same instants. Start and reset paused, add Play/Pause and a one-half-life step, let students record the exact initial state and distinguish model expectation from random counts. Align the prediction in mg and days with the experiment in atoms and seconds or explicitly connect the two.
2. **Stroop Test** (`src/sims/psychology/stroop-test/sim.js`, around lines 82 and 108–148). Indonesian learners see English ink words, response buttons, directions and lab instructions. English reading fluency can affect interference. Translate the stimulus vocabulary and matching targets together, then instructions, conditions and results. Compare trials within a language and explain how differences in colour perception affect interpretation.
3. **Linear Regression** (`src/sims/data-science/linear-regression/sim.js`, pointer handlers around lines 171–189). After Clear, two touchscreen taps and keyboard Record yielded a row with two points. The lab asks for five exact coordinates. Keyboard slopes work, but I found no keyboard method for entering those points. Add an editable x/y table with accessible add and remove buttons synchronised with the chart. Translate the lab, axes and controls. Use decimal commas consistently, including the drawn equation, which showed 1.00x + 0.00 alongside a 1,00 control. Use semicolons to separate coordinate components in Indonesian.

### Language coverage

Seven sampled Indonesian stages had substantial English in their starting controls or directions. Besides Stroop and Regression, the following five need attention. Paths are relative to `src/sims/`. Check the associated lab and recorded values alongside each sim.

| File | Evidence and suggested check |
| --- | --- |
| `computer-science/sorting-visualizer/sim.js` | Array size, Run, Shuffle and canvas operation counts remain English. Translate the lab and visual counters together. |
| `social-science/supply-demand/sim.js` | Demand intercept, Price control, quantity axis and lab remain English. A recorded row shows the internal value “none”. Translate displayed values while preserving internal keys. |
| `engineering/truss-analyzer/sim.js` | Load position and the prompt to tap a member remain English. Pair the diagram with a keyboard-selectable member list for inspecting force. |
| `music/beat-frequencies/sim.js` | Visual window, Play, listening prompt and lab remain English. Verify audio separately with a listener. |
| `climate/sea-level-rise/sim.js` | Sea level rise, coastal profile, new coastline and hypsometric curve remain English. Explain the graph in learner-friendly Indonesian. |

Earthquake Waves also retained “Reset” amid otherwise translated controls. Use “Atur ulang” and check that pupils can place the epicentre without a pointer. This isolated label is outside the seven above.

### What worked

- PR #12’s Stoichiometry showed methane combustion, limiting oxygen and 20,63 g of carbon dioxide versus 20.63 g in English. Solubility responded to a temperature change from 25 to 26 °C and a +5 g tap. The potassium nitrate row read 48,4 versus 48.4 g per 100 g water. Radioactive Decay had translated controls and recorded values despite the timing issue.
- Function Plotter displayed −2,95 versus −2.95 after a keyboard adjustment. Flower Pollination recorded “Angin” and decimal commas. Pocket Money responded to an arrow key from Rp50.000 to Rp55.000. Floating and Sinking provided Indonesian prediction choices. Optical Illusions offered Indonesian measuring prompts and a ruler.

### Reproduction and handoff log

1. Read HANDOFF.md and docs/sim-standard.md, verified the commit and inspected the existing preview setup. Selected one sim per subject plus two extra chemistry sims. Used temporary scripts outside the repository.
2. Served dist via Vite preview on 127.0.0.1 port 4192. Ran Playwright Chromium at 360 × 740 with touch, mobile mode, reduced motion and service workers blocked. Opened fresh contexts for both languages. Tapped Start and collected stage, lab, canvas text and errors. All 32 routes started without uncaught errors.
3. Sent arrow keys to the first visible range control where available. All 28 responded. Pressed Enter on Record on 28 lab routes. Sixteen immediately added a row. The other twelve still showed empty states, some requiring completed trials. Those outcomes need follow-up before classifying them as defects. Tested +5 g and sampled the decay clock again after 950 ms.
4. Captured six Indonesian canvases, visually checked the three chemistry views, and repeated the regression touch and Record test to confirm its output. Verified the concurrent branch change to 02228e8 touched only HANDOFF.md. No app files changed during this review.
5. Recheck each correction in both locales. Direct key presses on focused controls do not establish complete Tab order. Real phones, screen readers, audio quality, complete trial flows and classroom comprehension remain untested.
