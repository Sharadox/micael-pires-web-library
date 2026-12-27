import type { Exercise } from "@sharadox/training-web-library/exercise/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface ExerciseCardProperties {
  locale: HealthLocale;
  exercise: Exercise<HealthLocale>;
}
