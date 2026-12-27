import { BODYWEIGHT_SQUAT } from "@sharadox/micael-pires-web-library/exercise/bodyweight-squat";
import { BOX_SQUAT } from "@sharadox/micael-pires-web-library/exercise/box-squat";
import { CALF_RAISE } from "@sharadox/micael-pires-web-library/exercise/calf-raise";
import { COPENHAGEN_PLANK } from "@sharadox/micael-pires-web-library/exercise/copenhagen-plank";
import { GLUTE_BRIDGE } from "@sharadox/micael-pires-web-library/exercise/glute-bridge";
import { HIP_THRUST } from "@sharadox/micael-pires-web-library/exercise/hip-thrust";
import { NORDIC_HAMSTRING_CURL } from "@sharadox/micael-pires-web-library/exercise/nordic-hamstring-curl";
import { REVERSE_LUNGE } from "@sharadox/micael-pires-web-library/exercise/reverse-lunge";
import { SIDE_LYING_HIP_ABDUCTION } from "@sharadox/micael-pires-web-library/exercise/side-lying-hip-abduction";
import { SINGLE_LEG_CALF_RAISE } from "@sharadox/micael-pires-web-library/exercise/single-leg-calf-raise";
import { SINGLE_LEG_GLUTE_BRIDGE } from "@sharadox/micael-pires-web-library/exercise/single-leg-glute-bridge";
import { SINGLE_LEG_ROMANIAN_DEADLIFT } from "@sharadox/micael-pires-web-library/exercise/single-leg-romanian-deadlift";
import { SLIDING_LEG_CURL } from "@sharadox/micael-pires-web-library/exercise/sliding-leg-curl";
import { SPLIT_SQUAT } from "@sharadox/micael-pires-web-library/exercise/split-squat";
import { STEP_UP } from "@sharadox/micael-pires-web-library/exercise/step-up";
import { TIBIALIS_RAISE } from "@sharadox/micael-pires-web-library/exercise/tibialis-raise";
import { WALL_SIT } from "@sharadox/micael-pires-web-library/exercise/wall-sit";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The leg exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * LEG_EXERCISES.map((exercise) => exercise.identifier);
 */
export const LEG_EXERCISES: readonly TrainingExercise[] = [
  GLUTE_BRIDGE,
  SIDE_LYING_HIP_ABDUCTION,
  TIBIALIS_RAISE,
  CALF_RAISE,
  BOX_SQUAT,
  WALL_SIT,
  HIP_THRUST,
  SINGLE_LEG_GLUTE_BRIDGE,
  BODYWEIGHT_SQUAT,
  SPLIT_SQUAT,
  STEP_UP,
  REVERSE_LUNGE,
  SINGLE_LEG_CALF_RAISE,
  SINGLE_LEG_ROMANIAN_DEADLIFT,
  SLIDING_LEG_CURL,
  COPENHAGEN_PLANK,
  NORDIC_HAMSTRING_CURL,
];
