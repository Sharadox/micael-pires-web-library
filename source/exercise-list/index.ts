import { AGILITY_EXERCISES } from "@sharadox/micael-pires-web-library/agility-exercise-list";
import { CARDIO_EXERCISES } from "@sharadox/micael-pires-web-library/cardio-exercise-list";
import { CORE_EXERCISES } from "@sharadox/micael-pires-web-library/core-exercise-list";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { LEG_EXERCISES } from "@sharadox/micael-pires-web-library/leg-exercise-list";
import { MOBILITY_EXERCISES } from "@sharadox/micael-pires-web-library/mobility-exercise-list";
import { PULL_EXERCISES } from "@sharadox/micael-pires-web-library/pull-exercise-list";
import { PUSH_EXERCISES } from "@sharadox/micael-pires-web-library/push-exercise-list";
import { WARM_UP_EXERCISES } from "@sharadox/micael-pires-web-library/warm-up-exercise-list";

/**
 * Every exercise of the plan, group after group: warm-up, push, pull, legs, core, mobility, cardio and agility.
 *
 * @example
 * EXERCISES.find((exercise) => exercise.identifier === "push-up")?.title.en; // "Push-Up"
 */
export const EXERCISES: readonly TrainingExercise[] = [
  ...WARM_UP_EXERCISES,
  ...PUSH_EXERCISES,
  ...PULL_EXERCISES,
  ...LEG_EXERCISES,
  ...CORE_EXERCISES,
  ...MOBILITY_EXERCISES,
  ...CARDIO_EXERCISES,
  ...AGILITY_EXERCISES,
];
