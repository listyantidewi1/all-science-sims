# Packed red cells in the classroom

Independent AI desk review of the English and Indonesian versions of `src/sims/biology/blood-types` at `a083d8d`. This review checks a school model and its teaching claims. Clinical sign-off and Indonesian teacher review remain outstanding. Do not use this simulation for patient decisions.

## What passed

I checked each ordered donor–recipient pair against a separate lookup table for a simplified classroom rule. The rule uses ABO-compatible red cells and excludes D-positive red cells for D-negative recipients. All 64 classifications agreed. Of the 37 model mismatches, 21 involved only ABO, 9 only D, and 7 both. The 27 matches do not establish clinical safety.

The three illustrated A, B and D markers agreed with all eight named groups and three mystery cases. M1, M2 and M3 resolve to B+, O− and AB+ respectively. A marker that was never observed must remain distinguishable from a negative observation.

## Highest-priority corrections at the reviewed revision

1. **Separate the two activities.** In `sim.js` lines 141, 310–312 and 343–373, the transfusion activity equates mismatch with visible clumping. The previous regression assertion at `tests/chem-bio-labs.spec.js` line 51 even requires this for O+ → O−. D-negative status does not establish that anti-D is present. Exposure may lead to anti-D formation. Label the outcome as a model mismatch and explain the potential for sensitization. Reserve visible clumping for the teaching card. Carry the distinction into the table, ARIA text, explanations and tests.
2. **Limit claims to A, B and D.** D is one of several Rh antigens. O− cells can have other markers. A positive model match does not rule out other antibodies. Real compatibility checks are broader, and emergency policies differ. Remove guarantees of safety, assertions that hospitals always use a specific test and unsupported claims about individual Indonesian blood banks. Keep plasma and whole blood outside this model.
3. **Correct the counterexample.** In `details.js` under misconceptions, recognizing A alone does not imply anti-B in plasma. Both A and AB have the A marker. Ask learners how the B observation distinguishes these two groups. In the genetics example, Iᴬ and Iᴮ are codominant with each other and each is dominant over i in the usual school model.
4. **Make the conclusion testable.** In `sim.js` lines 106–116, a single O− → A+ observation cannot establish a claim about all eight recipients. Compare O− and A− donors with B+ held fixed, then O− and O+ donors with O− held fixed. Ask which marker differs in each comparison and require evidence from the recorded rows. Three quiz keys were all in the first position. Vary answer positions and retain the same keys in both languages.

Suggested classroom wording in English follows.

> This model compares A, B and D on red cells only. A D mismatch means anti-D could develop. It does not predict immediate clumping or determine whether a real transfusion is safe.

Suggested classroom wording in Indonesian follows.

> Model ini hanya membandingkan antigen A, B, dan D pada sel darah merah. Jika antigen D tidak cocok, tubuh penerima bisa membentuk antibodi anti-D. Sel darah merah belum tentu langsung menggumpal. Model ini tidak menentukan keamanan transfusi yang sebenarnya.

## Evidence and handoff

- Read `HANDOFF.md`, `docs/sim-standard.md`, the four blood-types modules and the existing Playwright assertion on the merged base. Checked the notes, objectives, diagram, task sequence, quiz, teacher answers, recorded results and accessible description.
- Retrieved blood-service guidance through web search. Some direct page opens failed, so I used the official indexed excerpts. [Lifeblood component compatibility](https://www.lifeblood.com.au/health-professionals/products/component-compatibility) distinguishes the ABO rule from RhD preferences. [Lifeblood Rh](https://www.lifeblood.com.au/health-professionals/testing/blood-groups/rh) explains D sensitization and other Rh markers. [Canadian Blood Services](https://professionaleducation.blood.ca/en/transfusion/clinical-guide/pre-transfusion-testing) distinguishes antibody screening from compatibility testing. [NIH MedlinePlus Genetics, Figure 4.8](https://medlineplus.gov/download/genetics/understanding/primer.pdf#page=88) illustrates inheritance.
- Used Node to import the pinned `model.js` via `git show`. Compared each donor against a literal set of expected donors for each recipient, then checked 11 independent A/B/D marker patterns. All 75 checks passed. Sent the critical issues to the maintainer. Findings describe the baseline. Recheck the revised language with a transfusion-medicine specialist and an Indonesian science teacher before classroom endorsement.
