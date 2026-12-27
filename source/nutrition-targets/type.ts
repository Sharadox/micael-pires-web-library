import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { PlanSource } from "@sharadox/micael-pires-web-library/health-plan/type";

export interface NutritionTargetsProperties {
  locale: HealthLocale;
  /** The nutrition sources, to name each target's. */
  sources: readonly PlanSource[];
}
