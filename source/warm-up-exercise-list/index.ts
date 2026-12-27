import { ANKLE_ROCK } from "@sharadox/micael-pires-web-library/exercise/ankle-rock";
import { ARM_CIRCLE } from "@sharadox/micael-pires-web-library/exercise/arm-circle";
import { CLAMSHELL } from "@sharadox/micael-pires-web-library/exercise/clamshell";
import { HIP_CIRCLE } from "@sharadox/micael-pires-web-library/exercise/hip-circle";
import { LEG_SWING } from "@sharadox/micael-pires-web-library/exercise/leg-swing";
import { MARCHING } from "@sharadox/micael-pires-web-library/exercise/marching";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The warm up exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * WARM_UP_EXERCISES.map((exercise) => exercise.identifier);
 */
export const WARM_UP_EXERCISES: readonly TrainingExercise[] = [
  MARCHING,
  ARM_CIRCLE,
  HIP_CIRCLE,
  LEG_SWING,
  ANKLE_ROCK,
  CLAMSHELL,
];
