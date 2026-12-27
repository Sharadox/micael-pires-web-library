import { ARCHER_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/archer-push-up";
import { CHAIR_DIP } from "@sharadox/micael-pires-web-library/exercise/chair-dip";
import { DIAMOND_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/diamond-push-up";
import { ELEVATED_PIKE_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/elevated-pike-push-up";
import { INCLINE_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/incline-push-up";
import { KNEE_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/knee-push-up";
import { PIKE_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/pike-push-up";
import { PLANK_SHOULDER_TAP } from "@sharadox/micael-pires-web-library/exercise/plank-shoulder-tap";
import { PSEUDO_PLANCHE_LEAN } from "@sharadox/micael-pires-web-library/exercise/pseudo-planche-lean";
import { PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/push-up";
import { WALL_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/wall-push-up";
import { WIDE_PUSH_UP } from "@sharadox/micael-pires-web-library/exercise/wide-push-up";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The push exercises of the plan, from the easiest to the hardest.
 *
 * @example
 * PUSH_EXERCISES.map((exercise) => exercise.identifier);
 */
export const PUSH_EXERCISES: readonly TrainingExercise[] = [
  WALL_PUSH_UP,
  INCLINE_PUSH_UP,
  KNEE_PUSH_UP,
  PUSH_UP,
  WIDE_PUSH_UP,
  DIAMOND_PUSH_UP,
  PIKE_PUSH_UP,
  CHAIR_DIP,
  PLANK_SHOULDER_TAP,
  ELEVATED_PIKE_PUSH_UP,
  ARCHER_PUSH_UP,
  PSEUDO_PLANCHE_LEAN,
];
