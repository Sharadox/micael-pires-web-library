# @sharadox/micael-pires-web-library

Micael Pires's sites and applications: the shared frame, and the content of application.micaelpires.com (the owner's training and nutrition plan).

Built from `template-web-library`: TypeScript in `source/`, one thing per folder, imports by package name, versions from 0.1.0, released by tagging `v<version>` on `index`.

## Training content

The owner's home training plan, typed with `@sharadox/training-web-library`'s contract (`Exercise`, `Program`,
`MovementFigure`), every text in American English and European Portuguese (`TrainingLocale`, `"en" | "pt"`). It is
written for a returning beginner whose knees hurt easily: zero equipment (floor, wall, table, chair, towel, door,
step, outdoors), knee-safe versions first, the pain rule everywhere.

### What is there

- `exercise/<identifier>` (74 exercises, one folder each): `PUSH_UP`, `TABLE_ROW`, `BOX_SQUAT`… Each is a
  `TrainingExercise`: title, description, category, qualities, muscles, equipment, measure, per side, at least four
  steps, three mistakes with their fixes, breathing, easier and harder versions, a knee note, the studies it leans on
  (`sources`) and its drawing (`figure`: key poses drawn by the training library's `MovementFigure`).
- `exercise/type`: `TrainingLocale`, `TrainingText`, `TrainingExercise` (the contract's `Exercise` plus `sources`).
- `exercise-list`: `EXERCISES`, every exercise; the groups are `warm-up-exercise-list`, `push-exercise-list`,
  `pull-exercise-list`, `leg-exercise-list`, `core-exercise-list`, `mobility-exercise-list`, `cardio-exercise-list`
  and `agility-exercise-list` (`PUSH_EXERCISES`…), each from the easiest to the hardest.
- `training-program`: `TRAINING_PROGRAM`, the week (push, pull and legs twice, each at 05:00 with a run, mobility or
  agility after it, brisk walks on Tuesday, Wednesday and Saturday, Sunday free) and its phases.
- `training-phase`: `TRAINING_PHASES`: Foundation (weeks 1–4), Build (6–9), Strength and Endurance (11–14), each
  followed by a deload week (5, 10, 15); then the program repeats one version harder.
- `training-session/<identifier>`: one `Session` each (`PUSH_A`, `MONDAY_RUN`, `SUNDAY_REST`…);
  `training-block/<identifier>` the shared warm-ups and cool-downs; `training-block-text` the main block's and the
  finisher's titles.
- `phase-dose`: `phaseDose({ foundation, build, strengthEndurance })` gives a prescription a dose for all six
  phases, each deload at about 60% of the volume with one more repetition in reserve; a phase left out gets
  `NOT_THIS_PHASE` (no sets), so one place of a session can name a different exercise version per phase. The
  interface leaves out a prescription whose dose has no sets.
- `training-guidance`: `TRAINING_GUIDANCE`, the short texts the application shows (how to use the plan, the pain
  rule, when to see a physiotherapist, progression, deloads, warm-up, breathing, running, pulling without a bar, rest,
  sleep, not medical advice).
- `training-source`: `TRAINING_SOURCES`, the studies and guidelines cited (identifier, title, authors, publication,
  year, DOI and its address, and what the plan takes from it), every DOI checked against Crossref.
- Drawing helpers: `pose-reach` (`poseReach`: give the hands and ankles as points, get the angles, so they stay
  planted between poses), `limb-reach` (`limbReach`, the two-segment solver behind it), `pose-ground` (`poseGround`:
  rest a pose's lowest point on the floor or a surface) and `figure-bound` (`figureBound`: the box around a posed
  figure).

### How to change it

- **An exercise:** edit its folder. Keep at least four steps, three mistakes, one to three easier and harder versions
  (another exercise's identifier, or a text), and both languages. Write poses with `poseReach`/`poseGround`; the
  tests check every pose rests on the floor (y 90) or its prop and stays inside the 100 × 100 frame.
- **A new exercise:** a new folder `exercise/<identifier>`, added to its group's list and to `EXPECTED` in
  `exercise-list/unit-test.ts`.
- **The program:** edit a session in `training-session/`. The tests check that every exercise exists, every phase has
  a sensible dose, deloads land near 60%, the sessions fit 04:30–19:00 outside work (14:00–18:00) with mornings under
  75 minutes, weekly running never rises more than 10% (`runningRamp` and `rampCheck` from the training library),
  and every week reaches the WHO 2020 guidelines (150+ aerobic minutes, strength on 2+ days).
- **A source:** add it to `TRAINING_SOURCES` with a verified DOI, then cite its identifier.

```ts
import { EXERCISES } from "@sharadox/micael-pires-web-library/exercise-list";
import { TRAINING_PROGRAM } from "@sharadox/micael-pires-web-library/training-program";
import { doseFor } from "@sharadox/training-web-library/dose-for";

const monday = TRAINING_PROGRAM.week[0];
const foundation = TRAINING_PROGRAM.phases[0];
for (const item of monday.sessions[0].blocks[1].items) {
  const dose = doseFor(item, foundation);
  if (dose.sets > 0) console.log(item.exercise, dose.sets, dose.amount);
}
```
