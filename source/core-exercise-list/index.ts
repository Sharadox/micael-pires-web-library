import { BEAR_CRAWL_HOLD } from "@sharadox/micael-pires-web-library/exercise/bear-crawl-hold";
import { BIRD_DOG } from "@sharadox/micael-pires-web-library/exercise/bird-dog";
import { DEAD_BUG } from "@sharadox/micael-pires-web-library/exercise/dead-bug";
import { FRONT_PLANK } from "@sharadox/micael-pires-web-library/exercise/front-plank";
import { HOLLOW_HOLD } from "@sharadox/micael-pires-web-library/exercise/hollow-hold";
import { REVERSE_CRUNCH } from "@sharadox/micael-pires-web-library/exercise/reverse-crunch";
import { SIDE_PLANK } from "@sharadox/micael-pires-web-library/exercise/side-plank";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The core exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * CORE_EXERCISES.map((exercise) => exercise.identifier);
 */
export const CORE_EXERCISES: readonly TrainingExercise[] = [
  DEAD_BUG,
  BIRD_DOG,
  FRONT_PLANK,
  SIDE_PLANK,
  REVERSE_CRUNCH,
  HOLLOW_HOLD,
  BEAR_CRAWL_HOLD,
];
