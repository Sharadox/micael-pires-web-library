import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { PlanDrawingFind } from "@sharadox/micael-pires-web-library/health-plan/type";

export interface FoodCardProperties {
  locale: HealthLocale;
  food: Food<HealthLocale>;
  drawing: PlanDrawingFind;
}
