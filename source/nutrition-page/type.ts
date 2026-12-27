import type { HealthDrawings, HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface NutritionPageProperties {
  locale: HealthLocale;
  plan: HealthPlan;
  drawings: HealthDrawings;
}
