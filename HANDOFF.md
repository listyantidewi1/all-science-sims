# All-Science Sims — working hand-off

This is the living hand-off for Dewi (project owner) and any assistant who takes over. Update it **on the working branch after each small task, test attempt, discovered blocker, and change of direction**. Include the branch/base, files changed, actual commands and results (including failed attempts), decisions, and the next concrete action. Preserve older entries; do not assert an unrun test passed. If a task is interrupted, leave the current work and a clear stopping point here.

## Project and rules

- Repository: https://github.com/listyantidewi1/all-science-sims
- Production: https://all-science-sims.vercel.app (Vercel). Plain JS + Vite, browser-only; no Python or server for live sims.
- License: PolyForm Noncommercial 1.0.0 plus the project's separate paid commercial licensing. Do not change these. External libraries are permitted by Dewi only if their licenses and transitive dependencies are compatible with this distribution; check their actual licenses first, preserve required notices in THIRD-PARTY-NOTICES.md (and any other required license files), and do not introduce a backend. Manim itself is not suitable for live typed functions in a browser; use browser drawing and animation for this sim.
- No push to main, merging, production publication, release/version bump or hosting/license change without Dewi's explicit approval. Work on a branch and open a PR. A release is separate; see the prior release commits for package.json, package-lock.json, public/sw.js, README and CHANGELOG patterns.
- Read docs/sim-standard.md and docs/curriculum-map.md, the README, top of CHANGELOG, and a recent rebuilt sim before coding. All student-facing text in English and Indonesian, using `{ en, id }`, Indonesian *kamu* and decimal commas. Include prediction, lab, quiz with explanations, teacher notes, accessible controls and 360 px layout. No NaN or Infinity on screen; verify hand calculations and slider limits, plus keyboard/touch; show limits/assumptions of numerical models honestly.
- Maintain the catalog, curriculum map, search, documentation, count, and tests whenever adding sims. Never claim a sim is pedagogically validated without independent teacher/student/device checks.
- Ask Dewi before starting a further batch of older-sim rebuilds or adding the proposed flagship sims. Keep older unrelated work separate from the current PR.

## Status as of 26 December 2026 (WIB)

Handoff from Claude originally said main was v1.31.0 (6cb3372), with typed Function Plotter unfinished. This was stale: on checking the remote, main was **v1.32.0, 8cf64674b197cfd010dcf78931b276e2c19be5da** (merged PR #5). There are **375** sim manifests. The Claude branch `claude/project-thread-9eu7cu` points to aaaf540b22020e2152a6b1781647e51403ae1937 (the release commit); it was one commit behind main, zero ahead. PR #4 had already merged the typed Function Plotter, and there were no open PRs at intake. No Gemini branch was visible remotely. Unpushed/local workspace work from another assistant cannot be inspected through this repo.

Current working branch: **`fix/function-plotter-correctness`**, based on main 8cf6467. Keep the changes together in one PR; do not merge it. The implementation is complete and targeted verification passed. Full-suite local test run was initiated; see latest log entries below; do not assume full-suite success until there is a completed result.

### Function Plotter change log / checkpoints

1. Checked GitHub branch refs and open PRs; compared Claude's branch with main. Read docs/sim-standard.md, docs/curriculum-map.md, README, CHANGELOG, original plotter source, parser and graph modules, shared canvas/controls/readout/params/lab code, existing tests, and rebuilt Box Plot & 5-Number Summary (src/sims/data-science/box-plot/) as the quality reference. Reviewed the v1.31.0 and v1.32.0 release changes.
2. Cloned the actual repo; created a new branch from latest main. `npm install` succeeded (40 packages). No package or lockfile changes. No project dependencies added.
3. Ran baseline numeric probes on Claude's already-merged implementation. Requested expressions and common domain breaks mostly worked. Found that `1/(1/x)` incorrectly had a finite value at zero, `(1/x)^0` could evaluate at a hole, and `1/0`, `1/(x-x)` and overflowing expressions could draw clipped infinite lines. Also found unlabelled stale graph/share-state during bad typing, no lab/quiz/teacher notes, and no pause control.
4. First attempted `PW_CHROMIUM_PATH=/usr/bin/chromium npm test -- tests/function-plotter.spec.js --workers=2`. Vite built successfully; 3 pure calculation tests passed, 4 browser tests could not launch because the system Chromium executable was only a broken wrapper. `npx playwright install chromium` then failed with HTTP 403 from Playwright's browser CDN. Installed a test-only portable Chromium via `npm install --no-save @sparticuz/chromium` in a temporary directory OUTSIDE this repo and used its executable at `/tmp/chromium`. This is solely an environment test workaround, not a runtime dependency or distributed library. The original 7-test suite then passed against Chromium.
5. src/lib/mathexpr.js: retained safe text → token → AST → closures (no eval or new Function). Guarded every intermediate value and power against undefined/nonfinite inputs. Recognized representable trig poles without erasing legitimate small nonzero arguments. Added scientific notation, bracket-type validation, semicolon-separated min/max argument lists with decimal commas, memoized identifier splitting to prevent repeated backtracking on malformed long words, and correctly rendered scientific notation in MathML. Log base 10, ln base e, radians; no new library. Scientific notation like 2e+1 is read as a number; use 2*e+1 when multiplying the constant.
6. src/sims/mathematics/function-plotter/graph.js: skip undefined and nonfinite samples instead of joining across them, and tighten numerical near-zero root detection. Kept explicit cuts for poles/holes and finite-precision sampling, which cannot guarantee that every arbitrarily narrow feature or discontinuity will be found. Points, roots, turning points and asymptotes are approximate.
7. src/sims/mathematics/function-plotter/sim.js: kept 14 examples and dynamic parameter sliders; error shown in both languages with the last valid function clearly labelled and shared instead of invalid input. A typed expression can be submitted with Enter or after a short debounce. Preserved old deep links; added pause/resume, reduced-motion handling, point keyboard precision, scientific numeric readout, no-value warning, axis-label placement, and accessible graph description. Added bilingual five-measurement lab: type x^2, record x = −2, −1, 0, 1, 2, compare f(−x) and f(x). Readout under the graph; use shared lab panel and print worksheet.
8. details.js: revised math wording (nonzero leading coefficient, absolute frequency/amplitude, true domain and asymptote definitions), rebuilt Learn cubic diagram, added four bilingual multiple-choice questions with explanations and teacher notes with measurements and task answers. manifest.js: hasLab true and more honest supported-expression description. CHANGELOG.md: Unreleased entries; README.md: plotter description and lab count 258. No version bump, no license or hosting change.
9. tests/function-plotter.spec.js: extended calculation cases to all requested examples and bad input, inverse trigonometry, scientific notation, decimal commas, nested undefined values, domain gaps, no overflow lines, false-root regression, malformed long input, valid share-state, 360 px EN/ID and keyboard use, 5-row lab, and pause/resume. An intermediate regression run had 9/11 green with keyboard step mismatch (0.5 instead of 0.05). Fixed the view-dependent point step and reran. Final test run described below is green.
10. Manually checked graph/canvas screenshots for desktop EN and 360 px ID, including sin(x)/x with an open circle at zero; no horizontal page overflow. Checked Learn figure in both languages and printed the empty worksheet to PDF in both: five rows, **one A4 page each**. Automated checks cover mobile layout and keyboard, but a real touch device and independent subject teacher/student review remain outstanding.
11. Local implementation commit d6a3b60 (all eight code/documentation/test files). Git CLI push attempted only for the named non-main branch, but shell had no GitHub credential. Use connected GitHub write tools for the remote branch/PR instead of inventing credentials. Do not push main or merge.

### Verification (actual results)

- `npm install`: passed.
- `node scripts/validate-learn.mjs src/sims/mathematics/function-plotter/details.js`: passed.
- Vite production build/prerender: passed, 782 pages generated.
- Final targeted command (portable Chromium; normal environments can use Playwright's installed browser):
  ```bash
  PW_CHROMIUM_PATH=/tmp/chromium npm test -- tests/function-plotter.spec.js tests/numbers.spec.js tests/labs.spec.js tests/sims.spec.js --grep 'typed functions|what is not a function|roots, turning|undefined intermediate|typing a function|keys write|links from before|Indonesian page: decimal|360 px, keyboard|the lab records|mathematics/function-plotter' --workers=2
  ```
  **14 passed**, including 11 plotter tests + one each for lab, number/slider extremes (fast clock), and sim smoke. Build passed as part of command. Required cases tested: x^2, -x^2, 2x+1, sin(x)/x, 1/x, tan(x), sqrt(x), ln(x), e^(-x^2), abs(x), 2+, sin(, foo(x).
- Both printed blank worksheets: 1 page each.
- Full `npm test` is 1,139 cases at this revision. Initial full run was stopped after final refinements so it would not test a stale build. Restarted on the final source with `PW_CHROMIUM_PATH=/tmp/chromium npm test -- --workers=6`. Running at this log entry; full result NOT yet verified. GitHub Actions is configured to run a full suite on PR/push. Check status and record the outcome before merging; also investigate any failures instead of assuming they are related/unrelated.
- Remaining practical validation: independent teacher and pupil review (EN and ID), real phone/touch check, and CI. Never mark all 375 sims rebuilt from this one change.

### Gemini's proposed curriculum expansion — catalog audit, not implementation

Dewi reported Gemini may have been building these but ran out of quota. At intake, main had 375 sims and there was no remote Gemini branch/PR. Search other workspaces only if Dewi supplies them. Do not overwrite or duplicate in-progress work. Cross-check again before each new sim, including newer branches and the catalog. Findings below are based on actual manifests; 'new' means no dedicated simulation found in this checkout, not a guarantee about unpublished work.

| Priority topic | State / suggested direction |
|---|---|
| Balancing Chemical Equations | New dedicated sim. Existing stoichiometry/limiting-reagent uses already balanced coefficients, not a student balancing activity. |
| Uniform Circular Motion & Centripetal Force | New dedicated string-cut/tangent sim. Orbital Mechanics and Lorentz Force are related but not this classroom activity. |
| Limits & Continuity | New dedicated sim; Function Plotter and Derivative are foundations. Reuse safe mathexpr.js/current graph code where suitable. |
| Fractions, Decimals & Percentages | Extend existing mathematics/fractions (pizza, bar, strip, decimals, number line) with 100-square grid and % conversions, rather than blindly duplicating. |
| Skeleton, Joints & Muscles | New dedicated sim. |
| Tsunami Wave Shoaling | New dedicated sim; use appropriate shallow-water model and clearly state simplifications. |
| AI Next-Token Prediction / Attention | New. Existing data-science/markov-text generates characters from n-grams, not a transformer demonstration. |
| Neural Network XOR | **Already exists** at data-science/perceptron: one neuron fails on XOR, hidden layer of 2–4 neurons trains and bends decision boundary. Do not duplicate. |
| Rotational Dynamics & Moment of Inertia | New rolling-body race/angular momentum sim; gear ratios are related. |
| Thermodynamic Processes on P–V Diagram | New dedicated general processes; Carnot and Otto already show particular cycles. |
| Kirchhoff & Internal Resistance | New dedicated two-loop circuit; existing circuits is simpler. |
| 2D Collisions / Optical Instruments | New dedicated 2D collisions and two-lens ray optics (existing collisions-1d, lenses, mirrors, and biology/microscope are related). |
| Isotopes & Weighted Atomic Mass | New dedicated weighted-average activity; existing mass spectrometer (Lorentz Force) has isotope examples. |
| Redox & Oxidation Numbers | New dedicated teaching activity; galvanic-cell/electrolysis cover related electrochemistry. |
| Solubility Product & Precipitation | New Ksp activity; Solubility & Saturation exists. |
| Natural Indicators in the Kitchen / Properties of Materials | Primary gap; pH Indicator Lab exists for grades 7–10 and describes red cabbage, not the proposed primary multi-indicator lab. |
| Flower Parts, Pollination & Seed Dispersal | New dedicated activity; Grow a Plant and Life Cycles related. |
| Blood Types & Transfusion | New dedicated ABO/Rh activity (teacher/medical-science review important). |
| Plant Transpiration & Stomata | New dedicated activity. |
| Ecological Succession | New dedicated activity; ecology sims related. |
| 3D Solids, Nets & Distances in a Cube | Surface Area and Volume (mathematics/solids-volume) already includes 3D rotation and net view; primary nets/cube diagonal specifically could extend the current coverage. |
| Law of Sines & Cosines | New dedicated non-right-triangle activity; trig-ratios is related. |
| Eigenvalues & Eigenvectors | New dedicated lab; Linear Transformations has 2×2 grid/matrix and determinant already. |
| Earthquake Epicentre Triangulation | **Already exists** at earth-space/earthquake-waves with 3 seismographs, S−P delay, circle radii, mystery mode. Existing stations are abstract A/B/C, so Indonesian examples are a potential extension, not grounds to duplicate the entire sim. |
| Soil Erosion & Terracing | New dedicated activity; forest/flood and rock cycle related. |
| Image Convolution & Filters | New dedicated activity; Pixels and Colour is a good prerequisite. |
| RLE & Huffman Compression | New dedicated activity. |
| Primary social science: Barter vs Money / Village Market | New primary gap; Yard-Sale Wealth Model is a different older-student inequality model. |
| Primary finance: Discounts, Tax & Change | New dedicated shopping activity; Pocket Money Planner exists for grades 3–5, covering budgeting and making change but not the proposed discounts/tax lab. |

Suggested first new batch for Dewi's approval: Balancing Chemical Equations, Uniform Circular Motion, Limits & Continuity. Then primary fractions/decimal/% extension, skeleton/joints/muscles, tsunami, and next-token/attention. Do not count an extension as a newly added sim. For every new entry update this log with design, science checks, exact file paths, tests, and decisions.

### Remaining older-sim work (not started)

Dewi's initial handoff: 63 primary-class sims meet the new standard; 312 older-class sims needed review/rebuild, especially English words on Indonesian pages. This PR improves one older-class sim, but the exact number meeting the standard still requires independent checking. Ask Dewi before starting the next batch. Preserve human-review notes: listen to sound sims; ask a gamelan teacher about slendro/pelog; compare Box Plot quartile convention against school books; try with real pupils and phones.

### Next step at this checkpoint

1. Upload this working branch through authorized GitHub connector tools, verify the remote tree against the tested local files and open a PR to main (do not merge).
2. Record the PR number/link and full-suite status here on the same branch. If interrupted before upload, the tested local commit plus this log are in the working checkout; use the connector or a properly authenticated checkout to continue. Never assume a PR was created without confirmation.
3. Dewi reviews the PR and teacher/mobile caveats; only merge/publish if explicitly approved. Ask which curriculum expansion to begin next.

### Coordination checkpoint — new branch detected while working

Dewi warned that other agents might be working on this repo simultaneously and asked to read the handoff. Rechecked GitHub: `codex/function-plotter-accuracy` appeared after the intake check. At inspection it pointed to exactly the same main commit, 8cf6467 (0 commits ahead/behind); there was no HANDOFF.md at main or either root/docs path on that branch, and no open PR. This may be another assistant preparing similar work. Leave that branch untouched, use only `fix/function-plotter-correctness`, and compare the two before merging either if the other gains commits. Do not duplicate or overwrite another assistant's work. If Dewi refers to a handoff not yet pushed, ask for its location or wait for it to become available.

### PR checkpoint — 26 December 2026, 00:40 WIB

- Authorized GitHub connector created all nine blobs; each returned SHA matched the local Git blob. The reconstructed remote tree SHA `55780f8d64e43ac2d5209473c3671eb004228ee2` matched the local tested tree (including handoff). The remote branch `fix/function-plotter-correctness` was created at commit `6cf0eed1b8e9c1239e32f67087451bcf33e3fe6d`.
- Opened **draft PR #6**: https://github.com/listyantidewi1/all-science-sims/pull/6, to main. Not merged or published. The root handoff was read back from the remote branch and verified. No main write. Another agent's `codex/function-plotter-accuracy` remained identical to main on the recheck; keep it untouched and compare any new commits before merge.
- Final local full suite in progress at this checkpoint: 916 passed, 0 failures reported so far, of 1,139 total. This is not a completed result. Verify final outcome in the next entry before considering this ready for review.
- Dewi reiterated the handoff must be updated at each checkpoint, and requested continuing with Astra/no model change; do not start any overlapping project or write to other agents' branches. No additional curriculum sim was implemented yet.
