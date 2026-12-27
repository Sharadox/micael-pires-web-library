import type { Exercise } from "@sharadox/training-web-library/exercise/type";
import type { Program } from "@sharadox/training-web-library/program/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface ExerciseProgressionProperties {
  locale: HealthLocale;
  program: Program<HealthLocale>;
  exercise: Exercise<HealthLocale>;
}
