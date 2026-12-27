import { BRISK_WALK } from "@sharadox/micael-pires-web-library/exercise/brisk-walk";
import { HILL_WALK } from "@sharadox/micael-pires-web-library/exercise/hill-walk";
import { WALK_RUN } from "@sharadox/micael-pires-web-library/exercise/walk-run";
import { EASY_RUN } from "@sharadox/micael-pires-web-library/exercise/easy-run";
import { STRIDES } from "@sharadox/micael-pires-web-library/exercise/strides";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The cardio exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * CARDIO_EXERCISES.map((exercise) => exercise.identifier);
 */
export const CARDIO_EXERCISES: readonly TrainingExercise[] = [BRISK_WALK, HILL_WALK, WALK_RUN, EASY_RUN, STRIDES];
