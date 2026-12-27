import type { HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface TrainingPageProperties {
  locale: HealthLocale;
  plan: HealthPlan;
}
