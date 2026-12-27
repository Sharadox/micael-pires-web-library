import type { HealthDrawings, HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FoodPageProperties {
  locale: HealthLocale;
  plan: HealthPlan;
  drawings: HealthDrawings;
  /** The food's identifier (the page's address); the route sends an unknown one to its not-found page first. */
  identifier: string;
}
