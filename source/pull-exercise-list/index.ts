import { DOOR_FRAME_ROW } from "@sharadox/micael-pires-web-library/exercise/door-frame-row";
import { DOOR_TOWEL_ROW } from "@sharadox/micael-pires-web-library/exercise/door-towel-row";
import { ONE_ARM_TABLE_ROW } from "@sharadox/micael-pires-web-library/exercise/one-arm-table-row";
import { PRONE_Y_T_W_RAISE } from "@sharadox/micael-pires-web-library/exercise/prone-y-t-w-raise";
import { REVERSE_SNOW_ANGEL } from "@sharadox/micael-pires-web-library/exercise/reverse-snow-angel";
import { SUPERMAN } from "@sharadox/micael-pires-web-library/exercise/superman";
import { TABLE_ROW } from "@sharadox/micael-pires-web-library/exercise/table-row";
import { TABLE_SCAPULAR_PULL } from "@sharadox/micael-pires-web-library/exercise/table-scapular-pull";
import { TOWEL_BICEPS_CURL_ISOMETRIC } from "@sharadox/micael-pires-web-library/exercise/towel-biceps-curl-isometric";
import { TOWEL_ISOMETRIC_PULL } from "@sharadox/micael-pires-web-library/exercise/towel-isometric-pull";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The pull exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * PULL_EXERCISES.map((exercise) => exercise.identifier);
 */
export const PULL_EXERCISES: readonly TrainingExercise[] = [
  SUPERMAN,
  PRONE_Y_T_W_RAISE,
  REVERSE_SNOW_ANGEL,
  TOWEL_BICEPS_CURL_ISOMETRIC,
  TOWEL_ISOMETRIC_PULL,
  TABLE_SCAPULAR_PULL,
  DOOR_FRAME_ROW,
  DOOR_TOWEL_ROW,
  TABLE_ROW,
  ONE_ARM_TABLE_ROW,
];
