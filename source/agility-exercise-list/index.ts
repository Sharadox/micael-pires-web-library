import { BOXER_SHUFFLE } from "@sharadox/micael-pires-web-library/exercise/boxer-shuffle";
import { LATERAL_SHUFFLE } from "@sharadox/micael-pires-web-library/exercise/lateral-shuffle";
import { ROPE_FREE_SKIPPING } from "@sharadox/micael-pires-web-library/exercise/rope-free-skipping";
import { SHADOW_BOXING } from "@sharadox/micael-pires-web-library/exercise/shadow-boxing";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The agility exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * AGILITY_EXERCISES.map((exercise) => exercise.identifier);
 */
export const AGILITY_EXERCISES: readonly TrainingExercise[] = [
  BOXER_SHUFFLE,
  LATERAL_SHUFFLE,
  SHADOW_BOXING,
  ROPE_FREE_SKIPPING,
];
