import type { Program } from "@sharadox/training-web-library/program/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface PhaseMarkProperties {
  locale: HealthLocale;
  program: Program<HealthLocale>;
  /** The phase this mark sits on. */
  phase: string;
}
