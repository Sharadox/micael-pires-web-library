import type { PlanGuidance, PlanSource } from "@sharadox/micael-pires-web-library/health-plan/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface GuidanceListProperties {
  locale: HealthLocale;
  guidance: readonly PlanGuidance[];
  /** The sources the texts cite, to name them under each. */
  sources?: readonly PlanSource[];
}
