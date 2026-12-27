import type { Exercise } from "@sharadox/training-web-library/exercise/type";
import type { Phase, Session } from "@sharadox/training-web-library/program/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface SessionChecklistProperties {
  locale: HealthLocale;
  /** The day (`yyyy-mm-dd`) the checklist records. */
  date: string;
  session: Session<HealthLocale>;
  phase: Phase<HealthLocale>;
  /** The plan's exercises by identifier. */
  exercises: ReadonlyMap<string, Exercise<HealthLocale>>;
}
