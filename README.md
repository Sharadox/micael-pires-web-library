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

## Nutrition content

The owner's vegan nutrition plan for application.micaelpires.com, typed with
[`@sharadox/nutrition-web-library`](https://github.com/Sharadox/nutrition-web-library) and written in English and
European Portuguese (`Translated<"en" | "pt">`). It is built on the foods the owner already buys, adds what a complete
vegan day needs, never uses onion or garlic, and offers an Easy or a Special choice at every meal.

### Install

```sh
pnpm add @sharadox/micael-pires-web-library @sharadox/nutrition-web-library
```

### What is in it

| Import (`@sharadox/micael-pires-web-library/…`) | Export                      | What it is                                                                                                                                 |
| ----------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `food/<identifier>`                             | `<IDENTIFIER>_FOOD`         | One food (`Food`): texts, category, nutrients per 100 g from USDA FoodData Central (its id in `source`), portion, why, storage, drawing.   |
| `food-list`                                     | `FOOD_LIST`                 | All 41 foods: the 20 the owner buys (`usual: true`), then the 21 the plan adds (`usual: false`, `why` says what each brings).              |
| `food-drawing/<identifier>`                     | `<Identifier>Drawing`       | The food's original monochrome drawing (props `title`, `className`; `role="img"`).                                                         |
| `food-drawing-list`                             | `foodDrawing(identifier)`   | The drawing component a food's `picture.source` names, or `undefined`.                                                                     |
| `food-drawing-frame`                            | `FoodDrawingFrame`          | The 100 × 100 `svg` every drawing draws in: round strokes in `currentColor`, named by its `<title>`.                                       |
| `food-drawing-soft`                             | `FOOD_DRAWING_SOFT`         | The style of a drawing's far side: `--middleground` when set (with `--middleground-opacity: 1`), else the foreground at 45%.               |
| `recipe/<identifier>`                           | `<IDENTIFIER>_RECIPE`       | One recipe (`Recipe`): Easy or Special, meal slots, servings, minutes, ingredients in grams and kitchen words, steps, why, tips, keeps.    |
| `recipe-list`                                   | `RECIPE_LIST`               | All 22 recipes.                                                                                                                            |
| `recipe-drawing/<identifier>`                   | `<Identifier>Drawing`       | The recipe's drawing: its dish with the food in it.                                                                                        |
| `recipe-drawing-list`                           | `recipeDrawing(identifier)` | The drawing component a recipe's `picture.source` names, or `undefined`.                                                                   |
| `recipe-drawing-vessel`                         | `RecipeDrawingVessel`       | A dish outline (`bowl`, `plate`, `jar`, `glass`, `box`, `tray`, `pot`) for recipe drawings.                                                |
| `meal-plan`                                     | `MEAL_PLAN`                 | The day (`MealPlan`): six meals fitted to waking at 04:00, training at 05:00, work 14:00–18:00 and sleep at 20:00, and five daily habits.  |
| `nutrition-guidance`                            | `NUTRITION_GUIDANCE`        | The short texts the application shows: Easy and Special, the Sunday batch, iron and vitamin C, tea and coffee, beans, flax, honest limits. |

### Example

```tsx
import { servingNutrients } from "@sharadox/nutrition-web-library/nutrient-sum";
import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
import { MEAL_PLAN } from "@sharadox/micael-pires-web-library/meal-plan";
import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";
import { recipeDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing-list";

const lunch = MEAL_PLAN.slots.find((slot) => slot.identifier === "lunch")!;
const recipe = RECIPE_LIST.find((item) => item.identifier === lunch.easy[0])!; // The Usual Bowl
const Drawing = recipeDrawing(recipe.identifier)!;
const nutrients = servingNutrients(recipe, FOOD_LIST); // about 820 kcal and 49 g of protein

export const Card = () => (
  <article>
    <Drawing title={recipe.title.en} className="picture" />
    <h2>{recipe.title.en}</h2>
    <p>{Math.round(nutrients.proteinGrams ?? 0)} g of protein</p>
  </article>
);
```

### The default day

The first Easy recipe of every meal makes the default day. It is tested against generic profiles bracketing a lean,
active young man (22–35 years, 175–190 cm, 62–78 kg, activity 1.4, 450 training kilocalories a day, gaining slowly;
`nutritionTargets` gives them 2950–3220 kcal): about 3040 kcal, 140 g of protein, 85 g of fiber, 8.5 g of plant
omega-3, 6.4 g of lysine, 39 mg of iron, 23.5 mg of zinc, 2040 mg of calcium and 150 µg of iodine, all from food, which
meets every profile's energy (±10%), protein and those minerals (`source/meal-plan/day-unit-test.ts`). Every all-Easy
and all-Special day stays within 15% of the middle profile's energy. Food alone leaves vitamin D (5.5 µg of 15), EPA and DHA
short, and B12 is never counted (the owner's prescription covers it). The iodine comes from 5 g of iodized salt (counted
at 30 mg/kg, the middle of the WHO's range), which puts the day's sodium near 3 g, above the WHO's 2 g: the guidance
says so plainly.

### Drawings

Every food and recipe has an original drawing: monochrome, round caps and joins, no text, no gradients, `currentColor`
for the near side and `FOOD_DRAWING_SOFT` for the far side, so they follow the page's color style. Set
`--middleground` (and `--middleground-opacity: 1`) to give the far side its own color.
