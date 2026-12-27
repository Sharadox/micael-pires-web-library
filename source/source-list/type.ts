import type { PlanSource } from "@sharadox/micael-pires-web-library/health-plan/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface SourceListProperties {
  locale: HealthLocale;
  sources: readonly PlanSource[];
  /** The list's accessible name. */
  label: string;
}
