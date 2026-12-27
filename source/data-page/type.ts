import type { HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface DataPageProperties {
  locale: HealthLocale;
  plan: HealthPlan;
}
