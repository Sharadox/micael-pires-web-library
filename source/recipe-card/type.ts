import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { PlanDrawingFind } from "@sharadox/micael-pires-web-library/health-plan/type";

export interface RecipeCardProperties {
  locale: HealthLocale;
  recipe: Recipe<HealthLocale>;
  foods: readonly Food<HealthLocale>[];
  drawing: PlanDrawingFind;
}
