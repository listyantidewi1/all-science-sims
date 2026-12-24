# The standard for a sim

What every sim in this collection should offer a student and a teacher. Use it when you add a sim or bring an older one up to date. A sim that meets it is *checked against this list*; only a subject teacher can say that it teaches well.

## 1. The science is right

- Work out at least three results by hand (or from a published table) and compare them with the numbers on the screen, at a normal setting and at both ends of the main sliders.
- Every quantity has a unit. Constants carry their real values. Simplifications are named on the page, in the words of the grade.
- No setting gives `NaN`, `Infinity`, an empty picture or an error (`tests/numbers.spec.js`). Models with small steps stay stable at 0.05 s per frame.
- The picture does not teach a wrong idea: sizes, directions, colours and labels agree with the text, and anything drawn out of scale says so.

## 2. The student thinks before the sim answers

- The lab starts with one prediction question about something the student can then measure. No text on the page gives the answer away: not the description, the tasks, the steps or a readout's name.
- Each test changes one thing and keeps the rest the same. A step says what to set and what to record, never what will come out.
- Three "Try this" tasks, all questions or challenges, all possible exactly as written, in the order easy → harder.
- The lab table can show the pattern: three to five different values that reach the interesting range.
- `conclude` asks for a claim with the numbers that support it.

## 3. The student can check what was learned

- `learn.quiz`: three or four questions with three or four options each. The wrong options are mistakes that students really make, and every option says why it is right or wrong. At least one question needs a value read from the sim, and at least one is about a new situation.

## 4. Both languages are complete

- Everything a student reads exists in English and in Indonesian: controls, readouts, picture labels, lab, tasks, quiz, teacher notes. Write texts as `{ en, id }`, so that another language can be added later.
- Both say the same thing. Indonesian uses *kamu* for the student, the terms of Indonesian school books, and a decimal comma (`num()` from the i18n module).
- Short sentences and everyday words for the lowest grade in `grade`. A new term is explained where it first appears.

## 5. It works on the device in the student's hand

- At 360 pixels wide the picture is complete: no text below 10 pixels, nothing cut off, no labels on top of each other, buttons and handles at least 40 pixels apart.
- Numbers that belong to the picture stand under it as text (`cv.readout`), not in a box that hides a part of the picture.
- Everything works by touch and by keyboard as well as by mouse.
- Nothing is told by colour alone. The canvas has an `aria-label` that says what the picture shows, for students who cannot see it; without one, the page uses the title and description of the sim.
- Motion can be paused, and starts paused when the device asks for reduced motion.

## 6. The diagram in Learn is readable

- No words outside the picture, cut off or on top of each other, in either language.
- It shows the idea, not a copy of the sim.

## 7. The teacher can use it tomorrow

- `learn.teacher`: the goal in one sentence, the time needed, what to do before, during and after the sim, the answers to the prediction and to "Try this" with the numbers from the sim, the mistake to listen for, and a way to do it with one device for the whole class.
- The empty worksheet prints on one or two pages in both languages.

## Checking

Someone other than the author does the tasks and the lab on the page, in both languages, on a laptop and at 360 pixels, and compares the numbers with their own calculation.
