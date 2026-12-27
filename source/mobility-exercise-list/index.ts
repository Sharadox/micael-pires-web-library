import { NECK_MOBILITY } from "@sharadox/micael-pires-web-library/exercise/neck-mobility";
import { WRIST_MOBILITY } from "@sharadox/micael-pires-web-library/exercise/wrist-mobility";
import { CHILDS_POSE } from "@sharadox/micael-pires-web-library/exercise/childs-pose";
import { CAT_COW } from "@sharadox/micael-pires-web-library/exercise/cat-cow";
import { KNEE_TO_WALL } from "@sharadox/micael-pires-web-library/exercise/knee-to-wall";
import { OPEN_BOOK_ROTATION } from "@sharadox/micael-pires-web-library/exercise/open-book-rotation";
import { HAMSTRING_FLOSS } from "@sharadox/micael-pires-web-library/exercise/hamstring-floss";
import { TOWEL_SHOULDER_DISLOCATE } from "@sharadox/micael-pires-web-library/exercise/towel-shoulder-dislocate";
import { HIP_SWITCH } from "@sharadox/micael-pires-web-library/exercise/hip-switch";
import { SUPPORTED_DEEP_SQUAT } from "@sharadox/micael-pires-web-library/exercise/supported-deep-squat";
import { COUCH_STRETCH } from "@sharadox/micael-pires-web-library/exercise/couch-stretch";
import { DOWNWARD_DOG } from "@sharadox/micael-pires-web-library/exercise/downward-dog";
import { WORLDS_GREATEST_STRETCH } from "@sharadox/micael-pires-web-library/exercise/worlds-greatest-stretch";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The mobility exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * MOBILITY_EXERCISES.map((exercise) => exercise.identifier);
 */
export const MOBILITY_EXERCISES: readonly TrainingExercise[] = [
  NECK_MOBILITY,
  WRIST_MOBILITY,
  CHILDS_POSE,
  CAT_COW,
  KNEE_TO_WALL,
  OPEN_BOOK_ROTATION,
  HAMSTRING_FLOSS,
  TOWEL_SHOULDER_DISLOCATE,
  HIP_SWITCH,
  SUPPORTED_DEEP_SQUAT,
  COUCH_STRETCH,
  DOWNWARD_DOG,
  WORLDS_GREATEST_STRETCH,
];
