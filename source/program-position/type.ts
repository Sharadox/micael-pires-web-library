import type { Program } from "@sharadox/training-web-library/program/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface ProgramPositionProperties {
  locale: HealthLocale;
  program: Program<HealthLocale>;
}
